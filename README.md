# denisglebko.cv

Multilingual CV site for **Denis Glebko** — Astro, static output, Cloudflare Workers.

## Local

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deploy

```bash
npm run build
npm run deploy
```

`dist/` is committed so Cloudflare Workers Builds can run `wrangler preview` / `wrangler deploy` without a dashboard build command. Rebuild and commit `dist/` whenever content or styles change.

Worker name: `denisglebko-cv` · domain: `denisglebko.cv`

## Routes

| Path | Locale |
|------|--------|
| `/` | English (default, no redirect) |
| `/en` | English (same content) |
| `/ru` | Russian |
| `/llms.txt` | Instructions for AI / ATS agents |
