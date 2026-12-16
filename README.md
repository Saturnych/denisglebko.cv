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

## CI / Deploy

- **CI** (`.github/workflows/ci.yml`) — on PRs and non-`develop` pushes: `npm run check` + `astro build` (no PDF).
- **Deploy** (`.github/workflows/deploy.yml`) — on push to `develop`:

1. `astro build`
2. Playwright PDF generation into `public/` (copied into `dist/`)
3. `wrangler deploy` of the full `dist/`

Required repository secrets (see `.env.example`):

- `CLOUDFLARE_API_TOKEN` — Workers Edit token
- `CLOUDFLARE_ACCOUNT_ID` — Cloudflare account id

Manual / local:

```bash
cp .env.example .env   # fill Cloudflare credentials
npm run deploy         # build + pdf + wrangler deploy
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
