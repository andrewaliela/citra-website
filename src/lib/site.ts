import { locales, type Locale } from "./i18n";

export const site = {
  name: "Citra OS",
  origin: "https://citra.andrewaliela.com",
  locales,
  defaultLocale: "en" as Locale,
  source: "https://github.com/andrewaliela/citra-os-public",
  ogImage: "/og-image.png",
} as const;

export function localePath(locale: Locale): string {
  return locale === site.defaultLocale ? "/" : `/${locale}/`;
}
