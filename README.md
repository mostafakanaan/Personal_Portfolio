# deutsch.mkanaan.de

Deutsch lernen & spielen. Served by the Cloudflare Worker `deutsch-site`.

- `site/` — the Worker (`worker.js`: router + `Room` Durable Object for live games) and the multilingual
  landing page (`landing.html`: de, en, es, fr, ru, ar, fa).
- `play/` — live classroom games at `/play` (no build step):
  `host.html` (teacher screen at `/play/host`, runs the games), `player.html` (phones join at `/play/<code>`),
  `content.js` (word lists A1–B1 + question generators), `qrcode.js` (MIT, Kazuhiko Arase).
  Games: Der/die/das Blitz, Verb-Duell, Wortschlange, Richtig oder falsch, Satzpuzzle, Bingo,
  Wer bin ich?, Lügendetektor, Satzbau-Battle. Optional teams (Berlin vs. Wien) and the teacher's own word list.
- `learn/` — the DfA learning platform (Aufgaben 1–15, A1–B2), taken unchanged from the portfolio
  (`main` at 96a2cac, just before it was removed in 8bf2e53) and moved under `/learn`.
  `learn/dist/` is the committed build the Worker serves.

Changes from the portfolio version: routes `/DfA/Aufgaben/*` → `/learn/*`, Vite `base: "/learn/"`,
router `basename="/learn"`, a learn-only `App.jsx`/`index.html`, and the Hörverstehen audio loaded from
the portfolio history via jsDelivr instead of being copied.

## Update the site
Edit files (for /learn: `cd learn && npm ci && npm run build`), commit and push this branch, then redeploy
the Worker with `SITE_COMMIT` set to the new commit. Files are fetched once per commit via jsDelivr and cached in KV.

Local test: `npx wrangler dev` with `SITE_COMMIT="local"` and `LOCAL_BASE` pointing at a static server for this folder.
