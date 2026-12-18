# denisglebko.cv

Multilingual CV site for **Denis Glebko** — Astro, static output, Cloudflare Workers.

## Local

```bash
npm install
npx playwright install chromium
npm run dev
npm run lint         # eslint
npm run format:check # prettier
npm run test         # vitest
npm run check        # format + lint + test + build
npm run check:perf   # build + Lighthouse CI (PageSpeed-like budgets)
npm run build
npm run pdf          # writes public/Denis_Glebko_CV_{EN,RU}.pdf and copies into dist/
npm run preview
```

Lighthouse CI (`lighthouserc.json`) audits `/`, `/en/`, and `/ru/` after a production build. It fails the job if Performance/A11y/Best Practices/SEO drop below 0.9, if render-blocking resources reappear, or if LCP/FCP/CLS exceed the budgets (same class of checks as Chrome Lighthouse / PageSpeed Insights).

## CI / Deploy

Workflows follow the same layout as [kurjerzy](https://github.com/Saturnych/kurjerzy):

- **CI & tests** (`.github/workflows/ci-tests.yml`) — on pull requests: format + lint + test + `astro build` + Lighthouse CI (no PDF).
- **Deploy Cloudflare Worker** (`.github/workflows/deploy-worker.yml`) — on push to `develop`:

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

| Path                      | Locale / asset                   |
| ------------------------- | -------------------------------- |
| `/`                       | English (default, no redirect)   |
| `/en`                     | English (same content)           |
| `/ru`                     | Russian                          |
| `/Denis_Glebko_CV_EN.pdf` | English PDF                      |
| `/Denis_Glebko_CV_RU.pdf` | Russian PDF                      |
| `/llms.txt`               | Instructions for AI / ATS agents |

## Docs

Project documentation (architecture, content, deploy, performance, analytics, PDFs): **[docs/](./docs/README.md)**.

## Agent docs

Coding agents should read **[AGENTS.md](./AGENTS.md)** (shared). Thin wrappers:

- `CLAUDE.md` — Claude Code (`@AGENTS.md`)
- `.github/copilot-instructions.md` — GitHub Copilot
- `.cursor/rules/project.mdc` — Cursor always-on rule

Public/site-facing LLM guidance remains in `public/llms.txt`.
