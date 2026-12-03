// deutsch.mkanaan.de — router + live game rooms
//
// Static files (landing page, /learn build, /play pages) live in the GitHub repo
// mostafakanaan/Personal_Portfolio on branch "deutsch-site". The Worker serves them at the commit
// in env.SITE_COMMIT: fetched once via jsDelivr, then kept in KV (binding FILES).
// To update the site: push to the branch, then redeploy with SITE_COMMIT set to the new commit.
//
// Live games: one Durable Object ("Room") per 4-digit room code. The teacher's screen (host) runs the
// game logic and decides scores; the room relays messages, measures answer times, keeps players and
// scores, and remembers each player's current screen so a phone can reload and continue.

const TYPES = {
  js: "text/javascript; charset=utf-8", css: "text/css; charset=utf-8", html: "text/html; charset=utf-8",
  svg: "image/svg+xml", png: "image/png", webp: "image/webp", json: "application/json; charset=utf-8", mp3: "audio/mpeg",
};
const SEC = { "x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin" };
const REPO = "https://cdn.jsdelivr.net/gh/mostafakanaan/Personal_Portfolio@";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/" || path === "/index.html") return serve(env, ctx, "site/landing.html", "no-cache");

    // /learn — prebuilt React app (learn/dist), SPA fallback to its index.html
    if (path === "/learn" || path.startsWith("/learn/")) {
      const isAsset = path.startsWith("/learn/assets/");
      const rel = isAsset ? "learn/dist" + path.slice("/learn".length) : "learn/dist/index.html";
      return serve(env, ctx, rel, isAsset ? "public, max-age=31536000, immutable" : "no-cache", isAsset ? 404 : 503);
    }

    // /play — live classroom games
    if (path === "/play/api/new" && request.method === "POST") {
      for (let i = 0; i < 12; i++) {
        const code = String(1000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 9000));
        const res = await env.ROOMS.get(env.ROOMS.idFromName(code)).fetch("https://room/init", { method: "POST" });
        if (res.ok) return json({ code, hostToken: (await res.json()).hostToken });
      }
      return json({ error: "busy" }, 503);
    }
    const ws = path.match(/^\/play\/ws\/(\d{4})$/);
    if (ws) {
      if (request.headers.get("Upgrade") !== "websocket") return new Response("Expected websocket", { status: 426 });
      return env.ROOMS.get(env.ROOMS.idFromName(ws[1])).fetch(request);
    }
    if (path.startsWith("/play/static/")) {
      const name = path.slice("/play/static/".length);
      if (!/^[\w.-]+$/.test(name)) return new Response("Not found", { status: 404 });
      return serve(env, ctx, "play/" + name, "public, max-age=300", 404);
    }
    if (path === "/play/host") return serve(env, ctx, "play/host.html", "no-cache");
    if (path === "/play" || /^\/play\/\d{4}$/.test(path)) return serve(env, ctx, "play/player.html", "no-cache");

    return Response.redirect(url.origin + "/", 302);
  },
};

async function serve(env, ctx, rel, cacheControl, missingStatus = 404) {
  const body = await getFile(env, ctx, rel);
  if (!body) {
    return missingStatus === 503
      ? new Response(SOON, { status: 503, headers: { "content-type": TYPES.html, ...SEC } })
      : new Response("Not found", { status: 404 });
  }
  const ext = rel.split(".").pop();
  return new Response(body, { headers: { "content-type": TYPES[ext] || "application/octet-stream", "cache-control": cacheControl, ...SEC } });
}

async function getFile(env, ctx, rel) {
  const commit = env.SITE_COMMIT;
  if (!commit || rel.includes("..")) return null;
  const key = `${commit}/${rel}`;
  if (!env.LOCAL_BASE) {
    const hit = await env.FILES.get(key, "arrayBuffer");
    if (hit) return hit;
  }
  const src = env.LOCAL_BASE ? `${env.LOCAL_BASE}/${rel}` : `${REPO}${commit}/${rel}`; // LOCAL_BASE: local testing only
  const res = await fetch(src);
  if (!res.ok) return null;
  const buf = await res.arrayBuffer();
  if (!env.LOCAL_BASE) ctx.waitUntil(env.FILES.put(key, buf));
  return buf;
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { "content-type": TYPES.json, "cache-control": "no-store", ...SEC } });
}

const SOON = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bald verfügbar</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b1220;color:#eef3f8;font:16px system-ui,sans-serif;text-align:center;padding:24px}
a{color:#21d4b4;text-decoration:none;font-weight:600}p{color:#93a1b5}</style></head>
<body><div><div style="font-size:42px">📚</div><h1>Bald verfügbar</h1><p>Wird gerade eingerichtet.<br>Being set up – available soon.</p><a href="/">← deutsch.mkanaan.de</a></div></body></html>`;

// ───────────────────────────── Game room ─────────────────────────────

const ROOM_TTL = 4 * 3600 * 1000; // a room code can be reused 4 h after its last activity
const MAX_PLAYERS = 60;
const TEAMS = ["berlin", "wien"];
const AVATARS = ["🦊", "🐼", "🐸", "🦁", "🐯", "🐨", "🐵", "🐙", "🦉", "🐧", "🦄", "🐝", "🐢", "🦔", "🐳", "🦒", "🐰", "🐻", "🐶", "🐱", "🦜", "🐞", "🦋", "🐬"];

function rid(n = 16) {
  const a = crypto.getRandomValues(new Uint8Array(n));
  return Array.from(a, b => "abcdefghijkmnopqrstuvwxyz23456789"[b % 33]).join("");
}

export class Room {
  constructor(state, env) {
    this.state = state;
    this.sockets = new Map(); // ws -> { role: "host"|"player"|null, pid }
    this.room = null;
    this.qStart = new Map(); // qid -> ms, for answer timing
    this.closedQ = new Set();
    this.ready = state.blockConcurrencyWhile(async () => { this.room = (await state.storage.get("room")) || null; });
  }

  save() { this.room.active = Date.now(); this.state.storage.put("room", this.room); }

  async fetch(request) {
    await this.ready;
    const url = new URL(request.url);

    if (url.pathname === "/init") {
      if (this.room && Date.now() - this.room.active < ROOM_TTL) return new Response("taken", { status: 409 });
      this.room = { hostToken: rid(24), created: Date.now(), active: Date.now(), players: {}, order: [], teams: false, views: {}, allView: null };
      this.qStart.clear(); this.closedQ.clear();
      this.save();
      return Response.json({ hostToken: this.room.hostToken });
    }

    if (!this.room) return new Response("Room not found", { status: 404 });
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    server.accept();
    const meta = { role: null, pid: null };
    this.sockets.set(server, meta);
    server.addEventListener("message", e => { try { this.onMessage(server, meta, JSON.parse(e.data)); } catch { /* ignore bad frames */ } });
    const drop = () => this.onClose(server, meta);
    server.addEventListener("close", drop);
    server.addEventListener("error", drop);
    return new Response(null, { status: 101, webSocket: client });
  }

  send(ws, msg) { try { ws.send(JSON.stringify(msg)); } catch { /* closed */ } }
  hosts() { return [...this.sockets].filter(([, m]) => m.role === "host").map(([ws]) => ws); }
  playerSockets(pid) { return [...this.sockets].filter(([, m]) => m.role === "player" && m.pid === pid).map(([ws]) => ws); }
  online(pid) { return this.playerSockets(pid).length > 0; }

  publicPlayers() {
    return this.room.order.filter(pid => this.room.players[pid]).map(pid => {
      const p = this.room.players[pid];
      return { pid, name: p.name, avatar: p.avatar, team: p.team, score: p.score, online: this.online(pid) };
    });
  }
  pushState() {
    const msg = { t: "state", players: this.publicPlayers(), teams: this.room.teams };
    for (const ws of this.hosts()) this.send(ws, msg);
  }
  toPlayer(pid, msg) { for (const ws of this.playerSockets(pid)) this.send(ws, msg); }
  playerInfo(pid) {
    const p = this.room.players[pid];
    return { t: "me", pid, name: p.name, avatar: p.avatar, team: p.team, score: p.score, teams: this.room.teams };
  }

  onMessage(ws, meta, m) {
    if (!m || typeof m.t !== "string") return;
    const room = this.room;

    // ── handshake ──
    if (m.t === "hello") {
      if (m.role === "host") {
        if (m.token !== room.hostToken) return this.send(ws, { t: "error", code: "auth" });
        meta.role = "host";
        this.send(ws, { t: "welcome", role: "host" });
        this.pushState();
        return;
      }
      meta.role = "player";
      const p = m.pid && room.players[m.pid];
      if (p && p.token === m.ptok) {
        meta.pid = m.pid;
        this.send(ws, this.playerInfo(m.pid));
        const v = room.views[m.pid] || room.allView;
        if (v) this.send(ws, { t: "view", view: v });
        this.pushState();
      } else {
        this.send(ws, { t: "need-name", teams: room.teams });
      }
      return;
    }

    if (m.t === "join" && meta.role === "player" && !meta.pid) {
      if (Object.keys(room.players).length >= MAX_PLAYERS) return this.send(ws, { t: "error", code: "full" });
      let name = String(m.name || "").replace(/\s+/g, " ").trim().slice(0, 18);
      if (!name) return this.send(ws, { t: "error", code: "name" });
      const taken = new Set(Object.values(room.players).map(p => p.name.toLowerCase()));
      let base = name, n = 2;
      while (taken.has(name.toLowerCase())) name = `${base} ${n++}`;
      const pid = rid(10);
      let team = null;
      if (room.teams) team = TEAMS.includes(m.team) ? m.team : this.smallerTeam();
      room.players[pid] = { name, token: rid(20), avatar: AVATARS[room.order.length % AVATARS.length], team, score: 0 };
      room.order.push(pid);
      meta.pid = pid;
      this.save();
      this.send(ws, { ...this.playerInfo(pid), ptok: room.players[pid].token });
      if (room.allView) this.send(ws, { t: "view", view: room.allView });
      this.pushState();
      return;
    }

    if (meta.role === "player" && meta.pid && room.players[meta.pid]) {
      if (m.t === "answer") {
        const qid = String(m.qid || "");
        if (!this.qStart.has(qid) || this.closedQ.has(qid)) return;
        const ms = Date.now() - this.qStart.get(qid);
        for (const h of this.hosts()) this.send(h, { t: "answer", pid: meta.pid, qid, value: m.value, ms });
      } else if (m.t === "team" && room.teams && TEAMS.includes(m.team)) {
        room.players[meta.pid].team = m.team; this.save();
        this.toPlayer(meta.pid, this.playerInfo(meta.pid)); this.pushState();
      } else if (m.t === "ping") {
        this.send(ws, { t: "pong" });
      }
      return;
    }

    if (meta.role !== "host") return;

    // ── host commands ──
    switch (m.t) {
      case "view": {
        // to: "all" | pid | [pids]; a view with a qid starts that question's clock
        const view = m.view || null;
        if (view && view.qid && !this.qStart.has(view.qid)) this.qStart.set(view.qid, Date.now());
        if (m.to === "all") {
          room.allView = view;
          room.views = {};
          for (const [s, mm] of this.sockets) if (mm.role === "player" && mm.pid) this.send(s, { t: "view", view });
        } else {
          const ids = Array.isArray(m.to) ? m.to : [m.to];
          for (const pid of ids) {
            if (!room.players[pid]) continue;
            room.views[pid] = view;
            this.toPlayer(pid, { t: "view", view });
          }
        }
        this.save();
        break;
      }
      case "close": for (const q of [].concat(m.qid || [])) this.closedQ.add(String(q)); break;
      case "award": {
        for (const a of m.list || []) {
          const p = room.players[a.pid];
          if (!p || !Number.isFinite(a.pts)) continue;
          p.score = Math.max(0, Math.round(p.score + a.pts));
          this.toPlayer(a.pid, { t: "score", score: p.score });
        }
        this.save(); this.pushState();
        break;
      }
      case "reset-scores":
        for (const p of Object.values(room.players)) p.score = 0;
        for (const pid of room.order) this.toPlayer(pid, { t: "score", score: 0 });
        this.save(); this.pushState();
        break;
      case "teams": {
        room.teams = !!m.on;
        for (const pid of room.order) {
          const p = room.players[pid]; if (!p) continue;
          p.team = room.teams ? (TEAMS.includes(p.team) ? p.team : this.smallerTeam()) : null;
        }
        this.save();
        for (const pid of room.order) this.toPlayer(pid, this.playerInfo(pid));
        this.pushState();
        break;
      }
      case "set-team": {
        const p = room.players[m.pid];
        if (p && room.teams && TEAMS.includes(m.team)) { p.team = m.team; this.save(); this.toPlayer(m.pid, this.playerInfo(m.pid)); this.pushState(); }
        break;
      }
      case "kick": {
        if (!room.players[m.pid]) break;
        this.toPlayer(m.pid, { t: "kicked" });
        for (const ws2 of this.playerSockets(m.pid)) { try { ws2.close(1000, "kicked"); } catch {} }
        delete room.players[m.pid];
        delete room.views[m.pid];
        room.order = room.order.filter(x => x !== m.pid);
        this.save(); this.pushState();
        break;
      }
      case "end": {
        for (const [s, mm] of this.sockets) if (mm.role === "player") this.send(s, { t: "ended" });
        room.active = 0; // frees the code
        this.state.storage.put("room", room);
        break;
      }
      case "ping": this.send(ws, { t: "pong" }); break;
    }
  }

  smallerTeam() {
    const c = { berlin: 0, wien: 0 };
    for (const p of Object.values(this.room.players)) if (p.team) c[p.team]++;
    return c.berlin <= c.wien ? "berlin" : "wien";
  }

  onClose(ws, meta) {
    this.sockets.delete(ws);
    if (meta.role === "player" && this.room) this.pushState();
  }
}
