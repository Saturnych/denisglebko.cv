# Analytics (Yandex.Metrika)

Official tag.js counter **`115189399`** is embedded on every page via `BaseLayout`.

## Files

| File                                 | Role                                         |
| ------------------------------------ | -------------------------------------------- |
| `src/components/YandexMetrika.astro` | Inline script + noscript pixel               |
| `src/scripts/yandex-metrika.ts`      | Cabinet snippet string                       |
| `src/layouts/BaseLayout.astro`       | Renders `<YandexMetrika />` before `</body>` |

## Init options

Aligned with the Metrika cabinet snippet:

- `ssr: true`
- `webvisor: true`
- `clickmap: true`
- `ecommerce: "dataLayer"`
- `accurateTrackBounce: true`
- `trackLinks: true`

## Production-only gate

The bootstrap runs only when `location.hostname` is `denisglebko.cv` or `www.denisglebko.cv`.

Why: loading Metrika on localhost / LHCI drops Lighthouse **best-practices** (third-party cookies / Issues panel). Production traffic still gets the full counter.

If the primary public hostname changes (for example always serving as `saturnych.cv`), extend the hostname allowlist in `src/scripts/yandex-metrika.ts` accordingly.
