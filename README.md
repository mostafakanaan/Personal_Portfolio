# deutsch.mkanaan.de

Deutsch lernen & spielen. Served by the Cloudflare Worker `deutsch-site`.

- `site/` — the Worker (`worker.js`) and the multilingual landing page (`landing.html`: de, en, es, fr, ru, ar, fa).
- `learn/` — the DfA learning platform (Aufgaben 1–15, A1–B2), taken unchanged from the portfolio
  (`main` at 96a2cac, just before it was removed in 8bf2e53) and moved under `/learn`.
  `learn/dist/` is the committed build the Worker serves.

Changes from the portfolio version: routes `/DfA/Aufgaben/*` → `/learn/*`, Vite `base: "/learn/"`,
router `basename="/learn"`, a learn-only `App.jsx`/`index.html`, and the Hörverstehen audio loaded from
the portfolio history via jsDelivr instead of being copied.

## Update /learn
```
cd learn && npm ci && npm run build
git add -A && git commit && git push
```
Then redeploy the Worker with `LEARN_COMMIT` set to the new commit.
