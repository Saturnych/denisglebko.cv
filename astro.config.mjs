// @ts-check
import { defineConfig } from "astro/config";

// Static site → Cloudflare Workers Static Assets (no adapter required)
export default defineConfig({
  site: "https://denisglebko.cv",
  trailingSlash: "never",
  build: {
    format: "directory",
  },
});
