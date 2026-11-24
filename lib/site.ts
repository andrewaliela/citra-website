import { locales, type Locale } from "./i18n";

/** Canonical origin — used for canonical URLs, hreflang, sitemap and OG tags. */
export const site = {
  name: "Raven Innovations",
  shortName: "Raven",
  origin: process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://citra.andrewaliela.com",
  locales,
  defaultLocale: "en" as Locale,
} as const;

export function localePath(locale: Locale): string {
  return locale === site.defaultLocale ? "/" : `/${locale}/`;
}
