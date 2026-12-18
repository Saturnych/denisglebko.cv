# AGENTS.md — denisglebko.cv

Instructions for coding agents working in this repository. Humans: see [README.md](./README.md) and the [docs/](./docs/README.md) set. Public site guidance for external LLMs/ATS: [public/llms.txt](./public/llms.txt).

## Project overview

Personal multilingual CV site for **Denis Glebko** ([@Saturnych](https://github.com/Saturnych)).

| Item                  | Value                                                          |
| --------------------- | -------------------------------------------------------------- |
| Live site             | https://denisglebko.cv                                         |
| Stack                 | Astro 7 (static), TypeScript, Cloudflare Workers Static Assets |
| Worker name           | `denisglebko-cv`                                               |
| Default deploy branch | `develop`                                                      |
| Node                  | `.nvmrc` → `24.22.1` (engines also allow `^22.23.4`)           |

Content is **data-driven**: almost all copy lives in `src/content/cv.ts` (EN + RU). Do not invent employers, dates, titles, or skills — edit that file (and keep EN/RU aligned).

## Repository map

```
src/
  content/cv.ts          # Source of truth for CV copy (en/ru)
  content/cv.test.ts     # Content / alignment tests
  components/            # CvPage, ThemeLangControls, YandexMetrika
  layouts/BaseLayout.astro
  pages/                 # /, /en, /ru, 404
  scripts/               # theme.ts, theme-boot.ts, yandex-metrika.ts (inlined)
  styles/global.css      # Design tokens + layout (inlined at build)
public/                  # Static assets, favicons, avatar, llms.txt, PDFs
scripts/generate-pdfs.ts # Playwright PDF after build
worker.ts                # Thin ASSETS passthrough for Wrangler
wrangler.jsonc           # Cloudflare Worker + static assets
lighthouserc.json        # Lighthouse CI budgets
docs/                    # Human project docs (architecture, deploy, …)
```

## Routes

| Path                           | Purpose                                                         |
| ------------------------------ | --------------------------------------------------------------- |
| `/`, `/en`                     | English CV (same content; no redirect)                          |
| `/ru`                          | Russian CV                                                      |
| `/404`                         | Styled not-found (also Worker `not_found_handling`)             |
| `/llms.txt`                    | Markdown for agents/ATS (`text/markdown` via `public/_headers`) |
| `/Denis_Glebko_CV_{EN,RU}.pdf` | Generated PDFs (deploy pipeline)                                |
| `/avatar.jpg`                  | Profile photo (keep favicons in sync if regenerating)           |

Astro: `trailingSlash: "never"`, `build.format: "directory"`, `build.inlineStylesheets: "always"`.

## Commands

```bash
npm ci
npx playwright install chromium   # needed for PDF generation
npm run dev                       # local Astro
# Cloud / agent environments that support Astro background mode:
#   astro dev --background
#   astro dev status | stop | logs

npm run format:check
npm run lint
npm run test                      # vitest (src/**/*.test.ts)
npm run build
npm run check                     # format + lint + test + build
npm run check:perf                # build + Lighthouse CI
npm run pdf                       # after build: EN/RU PDFs → public/ + dist/
npm run preview
npm run deploy                    # build + pdf + wrangler deploy (needs Cloudflare env)
```

Before finishing a change: run `npm run check`. For performance-sensitive UI/CSS/font/head changes, also run `npm run check:perf`.

## Content rules

1. **Single source of truth:** `src/content/cv.ts`. Update both `en` and `ru` together.
2. **Periods:** keep date strings aligned across locales (`н.в.` may map to `present` in tests).
3. **Spelling:** use **Fullstack** (one word), not “Full Stack” / “Full-stack”.
4. **External links** in the CV UI: `target="_blank"` and `rel="nofollow noopener noreferrer"`.
5. **JSON-LD** Person lives in `CvPage.astro` — keep `jobTitle`, `addressCountry` (`PL`), contacts, and keywords consistent with `cv.ts`.
6. **Hidden ATS block:** `data-ai-profile` / `aiKeywords` / `aiProfile` — update when changing role fit or stack narrative.
7. **`public/llms.txt`:** keep H1, summary blockquote, and Markdown links `[text](url)` (Lighthouse agentic browsing requires this shape).

## Design / front-end conventions

- Tokens and layout in `src/styles/global.css` (dark/light via `html[data-theme]`).
- Theme FOUC boot is inlined from `src/scripts/theme-boot.ts?raw` in `BaseLayout`.
- Yandex.Metrika: `src/components/YandexMetrika.astro` + snippet string in `src/scripts/yandex-metrika.ts` (counter `115189399`), included at the end of `<body>` via `BaseLayout`. The script self-gates to `denisglebko.cv` / `www.denisglebko.cv` so localhost and Lighthouse CI are not polluted by Metrika third-party cookies. Keep the official tag.js init options unless the cabinet settings change.
- Google Fonts load **non-blocking** (`preload` + `media="print"` / `onload`); do not reintroduce a render-blocking fonts stylesheet.
- Entrance `@keyframes rise` must start at `opacity: 0.001` (not `0`) so Lighthouse can detect LCP.
- Prefer small CSS; site CSS is inlined on purpose — avoid large new CSS chunks that force external stylesheets.
- 404 page must match the CV chrome (topbar, theme/lang controls, glow background).

## Testing

- Unit/content: Vitest — `src/content/cv.test.ts` (locales, contacts, experience alignment, LinkedIn-oriented title checks).
- Perf budgets: `@lhci/cli` via `lighthouserc.json` on `/`, `/en/`, `/ru/`:
  - 3 runs per URL, assertions use **median** (reduces CI runner noise)
  - categories performance / a11y / best-practices / seo ≥ 0.9
  - `render-blocking-insight` must pass
  - LCP ≤ 2.5s, FCP ≤ 1.8s, CLS ≤ 0.1
  - TBT is warn-only (≤ 200ms)
- PDF script is not part of PR CI; it runs on deploy.

## CI / deploy

- **PRs:** `.github/workflows/ci-tests.yml` → format, lint, test, build, Lighthouse CI (no PDF).
- **`develop` push:** `.github/workflows/deploy-worker.yml` → build, Playwright PDFs, `wrangler deploy`.
- Secrets (see `.env.example`): `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
- Pause Cloudflare Workers Builds auto-deploy so it does not overwrite GitHub Actions deploys that include PDFs.

## Git / PR habits for agents

- Prefer feature branches `cursor/<short-name>-62c5` off `develop` for this repo.
- Keep commits focused; do not commit secrets, `dist/`, `.lighthouseci/`, or generated PDFs unless the task explicitly regenerates checked-in assets under `public/` that are meant to ship.
- Do not expand scope into unrelated redesigns when asked for content or small fixes.

## Related agent files

| File                                                                 | Role                                            |
| -------------------------------------------------------------------- | ----------------------------------------------- |
| [AGENTS.md](./AGENTS.md)                                             | Shared instructions (this file)                 |
| [CLAUDE.md](./CLAUDE.md)                                             | Claude Code entry — imports AGENTS.md           |
| [.github/copilot-instructions.md](./.github/copilot-instructions.md) | GitHub Copilot / coding agent                   |
| [.cursor/rules/project.mdc](./.cursor/rules/project.mdc)             | Cursor always-on project rule                   |
| [public/llms.txt](./public/llms.txt)                                 | Instructions for _external_ site crawlers / ATS |
| [docs/](./docs/README.md)                                            | Human project documentation index               |

Astro reference docs: https://docs.astro.build
