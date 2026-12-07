// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Static Citra OS showcase: the original terminal presentation restored 1:1,
// with a light/dark switch on top. Seven locales, no client framework.
export default defineConfig({
  site: "https://citra.andrewaliela.com",
  output: "static",
  trailingSlash: "always",
  integrations: [sitemap()],
  build: { format: "directory" },
  vite: { plugins: [tailwindcss()] },
});
