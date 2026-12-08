import { dictionary } from "./dictionaries";
import { locales, type Locale } from "./i18n";
import { localePath, site } from "./site";

const ogLocales: Record<Locale, string> = {
  en: "en_GB", sw: "sw_KE", fr: "fr_FR", es: "es_ES", de: "de_DE", ja: "ja_JP", pt: "pt_PT",
};

export function pageUrl(locale: Locale): string {
  return `${site.origin}${localePath(locale)}`;
}

export function alternates() {
  return [
    ...locales.map((locale) => ({ hreflang: locale, href: pageUrl(locale) })),
    { hreflang: "x-default", href: pageUrl(site.defaultLocale) },
  ];
}

/** Every other locale, in Open Graph form, for `og:locale:alternate`. */
export function alternateOgLocales(locale: Locale): string[] {
  return locales.filter((other) => other !== locale).map((other) => ogLocales[other]);
}

export function headFor(locale: Locale) {
  const d = dictionary(locale);
  return {
    title: d.metaTitle,
    description: d.metaDescription,
    canonical: pageUrl(locale),
    alternates: alternates(),
    ogLocale: ogLocales[locale],
    ogAlternateLocales: alternateOgLocales(locale),
    ogTitle: d.metaTitle,
    ogDescription: d.metaDescription,
    ogImage: `${site.origin}${site.ogImage}`,
    ogImageType: "image/png",
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: `${d.brand}: ${d.heroTagline}`,
  };
}

export function jsonLd(locale: Locale): string {
  const d = dictionary(locale);
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Citra OS",
    applicationCategory: "OperatingSystem",
    operatingSystem: "x86 (i686)",
    description: d.metaDescription,
    url: pageUrl(locale),
    codeRepository: site.source,
    author: { "@type": "Person", name: "Andrew Aliela", url: "https://andrewaliela.com" },
  }).replace(/</g, "\\u003c");
}
