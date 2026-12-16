import { defineConfig } from "astro/config";

// Static site → Cloudflare Workers Static Assets (no adapter required)
export default defineConfig({
  site: "https://denisglebko.cv",
  trailingSlash: "never",
  build: {
    format: "directory",
    // Site CSS is tiny (~9KB); inline it so it is not a render-blocking request.
    inlineStylesheets: "always",
  },
});
