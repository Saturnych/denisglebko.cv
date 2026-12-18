# Deployment

## Domains

| Host                   | Role                                    |
| ---------------------- | --------------------------------------- |
| https://denisglebko.cv | Canonical site URL in Astro / package   |
| https://saturnych.cv   | Alternate domain (same Worker / assets) |

Worker name: **`denisglebko-cv`**.

## GitHub Actions

Workflows mirror the layout used on [kurjerzy](https://github.com/Saturnych/kurjerzy):

### Pull requests — `.github/workflows/ci-tests.yml`

On every PR:

1. `npm ci`
2. format check, lint, Vitest
3. `astro build`
4. Lighthouse CI (`npm run test:lighthouse`)

No PDF step on PRs.

### `develop` push — `.github/workflows/deploy-worker.yml`

1. `npm ci`
2. Install Playwright Chromium
3. `astro build`
4. `npm run pdf`
5. `wrangler deploy` via `cloudflare/wrangler-action@v3`

Also supports `workflow_dispatch`.

## Secrets

See `.env.example`:

| Secret / env            | Purpose               |
| ----------------------- | --------------------- |
| `CLOUDFLARE_API_TOKEN`  | Workers edit token    |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account id |

Local:

```bash
cp .env.example .env   # fill credentials
npm run deploy         # build + pdf + wrangler deploy
```

## Cloudflare Workers Builds

**Pause or disable** Cloudflare Workers Builds auto-deploy for this worker so it does not overwrite a GitHub Actions deploy that includes freshly generated PDFs.

## Headers

`public/_headers` ships with the static assets (Content-Type for `llms.txt` / `robots.txt` / PDFs, plus baseline security headers).
