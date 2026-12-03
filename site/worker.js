// deutsch.mkanaan.de — landing page + /learn (DfA learning platform)
// /learn files come from this repo's "deutsch-site" branch (learn/dist) at commit env.LEARN_COMMIT,
// fetched once via jsDelivr and kept in KV (binding FILES). To update: push, then deploy with the new commit.
import LANDING from "./landing.html";

const TYPES = { js: "text/javascript; charset=utf-8", css: "text/css; charset=utf-8", html: "text/html; charset=utf-8", svg: "image/svg+xml", png: "image/png", webp: "image/webp", json: "application/json" };
const SEC = { "x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin" };

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/" || path === "/index.html") {
      return new Response(LANDING, { headers: { "content-type": TYPES.html, "cache-control": "public, max-age=300", ...SEC } });
    }

    if (path === "/learn" || path.startsWith("/learn/")) {
      const commit = env.LEARN_COMMIT;
      const isAsset = path.startsWith("/learn/assets/");
      const rel = isAsset ? path.slice("/learn".length) : "/index.html"; // SPA: all other /learn routes get the shell
      const body = await getFile(env, ctx, commit, rel);
      if (!body) return isAsset ? new Response("Not found", { status: 404 }) : new Response(SOON, { status: 503, headers: { "content-type": TYPES.html, ...SEC } });
      const ext = rel.split(".").pop();
      const cache = isAsset ? "public, max-age=31536000, immutable" : "no-cache";
      return new Response(body, { headers: { "content-type": TYPES[ext] || "application/octet-stream", "cache-control": cache, ...SEC } });
    }

    if (path === "/play" || path.startsWith("/play/")) return Response.redirect(url.origin + "/", 302);
    return Response.redirect(url.origin + "/", 302);
  },
};

async function getFile(env, ctx, commit, rel) {
  if (!commit || rel.includes("..")) return null;
  const key = `${commit}/learn${rel}`;
  const hit = await env.FILES.get(key, "arrayBuffer");
  if (hit) return hit;
  const res = await fetch(`https://cdn.jsdelivr.net/gh/mostafakanaan/Personal_Portfolio@${commit}/learn/dist${rel}`);
  if (!res.ok) return null;
  const buf = await res.arrayBuffer();
  ctx.waitUntil(env.FILES.put(key, buf));
  return buf;
}

const SOON = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lernen</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b1220;color:#eef3f8;font:16px system-ui,sans-serif;text-align:center;padding:24px}
a{color:#21d4b4;text-decoration:none;font-weight:600}p{color:#93a1b5}</style></head>
<body><div><div style="font-size:42px">📚</div><h1>Lernen</h1><p>Wird gerade eingerichtet – bald verfügbar.<br>Being set up – available soon.</p><a href="/">← deutsch.mkanaan.de</a></div></body></html>`;
