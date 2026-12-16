# denisglebko.cv

Multilingual CV site for **Denis Glebko** — Astro, static output, Cloudflare Workers.

## Local

```bash
npm install
npx playwright install chromium
npm run dev
npm run build
npm run pdf          # writes public/Denis_Glebko_CV_{EN,RU}.pdf and copies into dist/
npm run preview
```

## Deploy

Production deploy is owned by **GitHub Actions** (`.github/workflows/deploy.yml`):

1. `astro build`
2. Playwright PDF generation into `public/` (copied into `dist/`)
3. `wrangler deploy` of the full `dist/`

Required repository secret:

- `CLOUDFLARE_API_TOKEN` — Workers Edit token for this account

Optional: `CLOUDFLARE_ACCOUNT_ID` (defaults to the denisglebko-cv account).

Manual / local:

```bash
npm run deploy       # build + pdf + wrangler deploy
```

Disable or pause **Cloudflare Workers Builds** auto-deploy for this worker so it does not overwrite a GitHub Actions deploy that includes the PDFs.

Worker name: `denisglebko-cv` · domain: `denisglebko.cv`

## Routes

| Path | Locale / asset |
|------|----------------|
| `/` | English (default, no redirect) |
| `/en` | English (same content) |
| `/ru` | Russian |
| `/Denis_Glebko_CV_EN.pdf` | English PDF |
| `/Denis_Glebko_CV_RU.pdf` | Russian PDF |
| `/llms.txt` | Instructions for AI / ATS agents |
