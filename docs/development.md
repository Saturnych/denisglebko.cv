# Development

## Prerequisites

- Node from `.nvmrc` (`24.22.1`) or engines `^22.23.4 || ^24.22.1`
- npm
- Chromium via Playwright **only** if you generate PDFs (`npm run pdf`)

```bash
npm ci
npx playwright install chromium   # optional until you need PDFs
```

## Scripts

| Command                | What it does                                       |
| ---------------------- | -------------------------------------------------- |
| `npm run dev`          | Astro local server                                 |
| `npm run build`        | Production static build → `dist/`                  |
| `npm run preview`      | Preview `dist/`                                    |
| `npm run lint`         | ESLint                                             |
| `npm run format`       | Prettier write                                     |
| `npm run format:check` | Prettier check                                     |
| `npm run test`         | Vitest (once)                                      |
| `npm run test:watch`   | Vitest watch                                       |
| `npm run check`        | format + lint + test + build                       |
| `npm run check:perf`   | build + Lighthouse CI                              |
| `npm run pdf`          | After build: EN/RU PDFs → `public/` + `dist/`      |
| `npm run deploy`       | build + pdf + `wrangler deploy` (needs Cloudflare) |

Cloud / agent environments that support Astro background mode:

```bash
astro dev --background
astro dev status
astro dev logs
astro dev stop
```

## Tooling

- **TypeScript** — `tsconfig.json`, Astro + Workers types
- **ESLint** — `eslint.config.js` (flat config, Astro plugin, Prettier compat)
- **Prettier** — `.prettierrc.json`; `.mdc` Cursor rules are ignored via `.prettierignore`
- **Vitest** — `vitest.config.ts`; tests under `src/**/*.test.ts`
- **Wrangler** — local deploy / Cloudflare CLI

## Before finishing a change

1. `npm run check`
2. For CSS / fonts / `<head>` / layout performance work: also `npm run check:perf`

See [performance.md](./performance.md) and [content.md](./content.md).
