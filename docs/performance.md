# Performance (Lighthouse CI)

Budgets live in **`lighthouserc.json`**. PR CI runs `lhci autorun` against the static `dist/` on `/`, `/en/`, and `/ru/`.

## Settings that matter

- **3 runs** per URL
- Assertions use **`aggregationMethod: "median"`** (reduces single-run runner noise)
- Categories audited: performance, accessibility, best-practices, seo

## Budgets (error unless noted)

| Check                     | Threshold                |
| ------------------------- | ------------------------ |
| Category scores           | ≥ 0.9                    |
| `render-blocking-insight` | must pass (score 1)      |
| LCP                       | ≤ 2500 ms                |
| FCP                       | ≤ 1800 ms                |
| CLS                       | ≤ 0.1                    |
| Total Blocking Time       | ≤ 200 ms (**warn** only) |

## Commands

```bash
npm run check:perf    # build + lhci
npm run test:lighthouse
```

## Common pitfalls

1. **Render-blocking Google Fonts** — keep the preload + `media="print"` / `onload` pattern in `BaseLayout`.
2. **LCP invisible** — entrance animation must not start at `opacity: 0` (use `0.001`).
3. **Large external CSS** — prefer inlined site CSS; do not add heavy stylesheets.
4. **Third-party analytics on localhost** — Yandex.Metrika self-gates to production hostnames so LHCI is not failed by third-party cookies. See [analytics.md](./analytics.md).

If a docs-only or unrelated PR fails only on a flaky performance median, re-run CI first; then inspect `.lighthouseci/` reports locally after `npm run check:perf`.
