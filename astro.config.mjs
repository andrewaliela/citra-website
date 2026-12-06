// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Static showcase for Citra OS: seven prerendered locales, served by nginx on
// the Raven hosts. The terminal panel is pure HTML and CSS, no client script.
export default defineConfig({
  site: "https://citra.andrewaliela.com",
  output: "static",
  trailingSlash: "always",
  integrations: [sitemap()],
  build: { format: "directory" },
});
