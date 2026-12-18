# Content

Almost all hireable copy lives in **`src/content/cv.ts`** (English + Russian). Do not invent employers, dates, titles, or skills.

## Editing rules

1. **Single source of truth:** update `en` and `ru` together in `cv.ts`.
2. **Periods:** keep date strings aligned across locales (`н.в.` may map to `present` in tests).
3. **Spelling:** use **Fullstack** (one word), not “Full Stack” / “Full-stack”.
4. **External links** in the CV UI: `target="_blank"` and `rel="nofollow noopener noreferrer"`.
5. **JSON-LD** Person is built in `CvPage.astro` — keep `jobTitle`, `addressCountry` (`PL`), contacts, and keywords consistent with `cv.ts`.
6. **Hidden ATS block:** `data-ai-profile` / `aiKeywords` / `aiProfile` — update when changing role fit or stack narrative.
7. **`public/llms.txt`:** keep H1, a summary blockquote, and Markdown links `[text](url)` (shape expected by agentic / Lighthouse checks).

## Tests

`src/content/cv.test.ts` (Vitest) covers locales, contacts, experience alignment, and LinkedIn-oriented title checks.

```bash
npm run test
```

## Related surfaces outside this file

| Surface                          | Where                                    |
| -------------------------------- | ---------------------------------------- |
| Page chrome / sections           | `src/components/CvPage.astro`            |
| Theme + language controls        | `src/components/ThemeLangControls.astro` |
| SEO / OG / fonts / Metrika shell | `src/layouts/BaseLayout.astro`           |
| Profile README (GitHub)          | Separate repo `Saturnych/Saturnych`      |

After content edits that change titles or experience order, regenerate PDFs on deploy (or locally with `npm run build && npm run pdf`) so downloadable resumes match the site. See [pdfs.md](./pdfs.md).
