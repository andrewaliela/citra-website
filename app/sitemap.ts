export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { localePath, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((l) => ({
    url: `${site.origin}${localePath(l)}`,
    lastModified: new Date("2026-11-20"),
    changeFrequency: "weekly",
    priority: l === site.defaultLocale ? 1 : 0.8,
    alternates: {
      languages: Object.fromEntries(
        locales.map((x) => [x, `${site.origin}${localePath(x)}`]),
      ),
    },
  }));
}
