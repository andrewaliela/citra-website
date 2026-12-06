import type { NextConfig } from "next";

// Static export: every page and locale is prerendered HTML. The Raven hosts
// serve the output through the nginx runtime image (see nginx.conf), which also
// carries the security headers and the published /login redirect, because
// Next.js `headers()` and `redirects()` are ignored with `output: "export"`.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
