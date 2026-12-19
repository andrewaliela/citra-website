import { locales, type Locale } from "./i18n";

export const site = {
  name: "Citra OS",
  origin: "https://citra.andrewaliela.com",
  locales,
  defaultLocale: "en" as Locale,
  ogImage: "/og-image.png",
  source: "https://github.com/andrewaliela/citra",
} as const;

export function localePath(locale: Locale): string {
  return locale === site.defaultLocale ? "/" : `/${locale}/`;
}
