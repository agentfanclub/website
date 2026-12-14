import { defineConfig } from "cf/config";

// Assets-only Worker (no entrypoint) serving the static Astro build in `dist`.
// The custom domain (agentfanclub.org) is attached manually during cutover
// from Cloudflare Pages; see README.
export default defineConfig({
  worker: {
    name: "agentfanclub-website",
    compatibilityDate: "2026-11-25",
    assets: {
      // Astro emits directory-style pages (foo/index.html), so /foo and /foo/
      // resolve the way they did on Pages.
      htmlHandling: "auto-trailing-slash",
      // Serve dist/404.html (from src/pages/404.astro) with a 404 status.
      notFoundHandling: "404-page",
    },
  },
});
