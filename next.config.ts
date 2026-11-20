import type { NextConfig } from "next";

// Static export: all pages are prerendered HTML. Security headers are applied
// by the nginx runtime image (see nginx.conf) and the Cloudflare edge, because
// Next.js `headers()` is ignored with `output: "export"`.
//
// Redirects are likewise not executed at runtime by a static export — there is
// no Next.js server. The declaration below records the redirect published on
// the source public surface (/login -> /); nginx.conf enforces it at runtime.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
  async redirects() {
    return [{ source: "/login", destination: "/", permanent: true }];
  },
};

export default nextConfig;
