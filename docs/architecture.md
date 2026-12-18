# Architecture

Personal multilingual CV site: **Astro 7** static HTML → **Cloudflare Workers Static Assets**.

## High-level flow

```
src/content/cv.ts  →  Astro pages/components  →  dist/  →  Wrangler assets (Worker denisglebko-cv)
                         ↑
              global.css, theme scripts, Metrika
```

There is no server-rendered app runtime. `worker.ts` only binds `ASSETS` and passes requests through. Custom 404 uses Wrangler `not_found_handling: "404-page"`.

## Repository map

```
src/
  content/cv.ts              # Source of truth for CV copy (en / ru)
  content/cv.test.ts         # Content / alignment tests (Vitest)
  components/                # CvPage, ThemeLangControls, YandexMetrika
  layouts/BaseLayout.astro   # HTML shell, SEO meta, fonts, Metrika hook
  pages/                     # /, /en, /ru, 404
  scripts/                   # theme.ts, theme-boot.ts, yandex-metrika.ts
  styles/global.css          # Design tokens + layout (inlined at build)
public/                      # Favicons, avatar, llms.txt, robots, PDFs, _headers
scripts/generate-pdfs.ts     # Playwright PDF after build
worker.ts                    # Thin ASSETS passthrough
wrangler.jsonc               # Worker name + static assets config
lighthouserc.json            # Lighthouse CI budgets
docs/                        # This documentation set
```

## Routes

| Path                           | Purpose                                                  |
| ------------------------------ | -------------------------------------------------------- |
| `/`, `/en`                     | English CV (same content; no redirect between them)      |
| `/ru`                          | Russian CV                                               |
| `/404`                         | Styled not-found (also Worker fallback)                  |
| `/llms.txt`                    | Markdown for agents/ATS (`text/markdown` via `_headers`) |
| `/Denis_Glebko_CV_{EN,RU}.pdf` | Generated PDFs (deploy pipeline)                         |
| `/avatar.jpg`                  | Profile photo                                            |

Astro config highlights (`astro.config.ts`):

- `site: "https://denisglebko.cv"`
- `trailingSlash: "never"`
- `build.format: "directory"`
- `build.inlineStylesheets: "always"` (keeps CSS out of a separate render-blocking request)

## Worker

| Setting             | Value                 |
| ------------------- | --------------------- |
| Name                | `denisglebko-cv`      |
| Entry               | `worker.ts`           |
| Assets directory    | `./dist`              |
| Binding             | `ASSETS`              |
| 404 handling        | `404-page`            |
| HTML trailing slash | `auto-trailing-slash` |

See [deployment.md](./deployment.md) for CI and secrets.
