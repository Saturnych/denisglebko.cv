# Documentation — denisglebko.cv

Human-oriented project docs. Coding agents should also read root [AGENTS.md](../AGENTS.md). Public/site-facing notes for external LLMs and ATS: [public/llms.txt](../public/llms.txt).

## Contents

| Doc                                  | Topic                                     |
| ------------------------------------ | ----------------------------------------- |
| [architecture.md](./architecture.md) | Stack, repo layout, routing, Worker       |
| [development.md](./development.md)   | Local setup, scripts, tooling             |
| [content.md](./content.md)           | Editing CV copy (EN/RU), ATS / JSON-LD    |
| [design.md](./design.md)             | Theme, CSS tokens, fonts, 404 chrome      |
| [deployment.md](./deployment.md)     | CI, Cloudflare deploy, secrets, domains   |
| [performance.md](./performance.md)   | Lighthouse CI budgets and common pitfalls |
| [analytics.md](./analytics.md)       | Yandex.Metrika                            |
| [pdfs.md](./pdfs.md)                 | Playwright PDF generation                 |

## Quick links

- Live site: https://denisglebko.cv (also https://saturnych.cv)
- Repo: https://github.com/Saturnych/denisglebko.cv
- Default branch for deploys: `develop`
- Node: see `.nvmrc` (`24.22.1`; engines also allow `^22.23.4`)
