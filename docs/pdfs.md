# PDFs

EN and RU resume PDFs are generated with **Playwright** after a production build.

## Script

`scripts/generate-pdfs.ts`:

1. Serves `dist/` over a local HTTP server
2. Opens Chromium
3. Prints `/` → `Denis_Glebko_CV_EN.pdf` and `/ru` → `Denis_Glebko_CV_RU.pdf`
4. Writes into `public/` and copies into `dist/` so deploy ships them

## Commands

```bash
npm run build
npx playwright install chromium   # once per machine
npm run pdf
```

Or together: `npm run build:deploy` / `npm run deploy`.

## CI

- **Not** run on pull-request CI (keeps PR jobs lighter).
- **Is** run on `develop` deploy workflow before `wrangler deploy`.

Checked-in PDFs under `public/` may lag local content until the next deploy (or a manual `npm run pdf`). Prefer regenerating when experience or titles change materially.
