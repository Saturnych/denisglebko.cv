# GitHub Copilot — denisglebko.cv

Follow the shared project instructions in [AGENTS.md](../AGENTS.md).

## Quick facts

- Astro 7 static CV site deployed to Cloudflare Workers (`denisglebko-cv`).
- CV content source of truth: `src/content/cv.ts` (English + Russian).
- PR checks: Prettier, ESLint, Vitest, `astro build`, Lighthouse CI.
- Deploy from `develop` generates EN/RU PDFs with Playwright, then Wrangler deploy.

When changing experience, titles, or skills, update both locales and keep tests green (`npm run test` / `npm run check`).
