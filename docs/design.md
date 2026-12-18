# Design

Visual system for the CV site: dark/light theme, compact resume layout, no card-heavy marketing chrome.

## Tokens and layout

- All tokens and layout live in **`src/styles/global.css`**.
- Theme via `html[data-theme="dark"|"light"]`.
- Site CSS is intentionally small and **inlined** at build (`inlineStylesheets: "always"`). Avoid large new CSS chunks that force external stylesheets.

## Theme boot (FOUC)

`src/scripts/theme-boot.ts` is imported as `?raw` and inlined in `BaseLayout` **before paint** so the chosen theme does not flash.

Interactive toggle + persistence: `src/scripts/theme.ts` (loaded from `ThemeLangControls.astro`).

## Fonts

Google Fonts (Syne, Manrope, IBM Plex Mono) load **non-blocking**:

- `rel="preload" as="style"`
- stylesheet with `media="print"` + `onload="this.media='all'"`
- `<noscript>` fallback

Do **not** reintroduce a render-blocking fonts stylesheet.

## Motion / LCP

Entrance `@keyframes rise` must start at `opacity: 0.001` (not `0`) so Lighthouse can still detect LCP.

## 404

`src/pages/404.astro` must match CV chrome: topbar, theme/lang controls, glow background.

## Favicons / avatar

Assets under `public/` (`favicon.*`, `apple-touch-icon.png`, `avatar.jpg`, …). If regenerating the portrait, keep favicon derivatives in sync.
