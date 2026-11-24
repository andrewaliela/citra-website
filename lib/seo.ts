import type { Metadata } from "next";
import { dictionary } from "./dictionaries";
import { locales, type Locale } from "./i18n";
import { localePath, site } from "./site";

/**
 * Open Graph locales are language_REGION values, independent of the bare
 * language codes used by hreflang. They are fixed per supported language.
 */
const ogLocales: Record<Locale, string> = {
  en: "en_GB",
  sw: "sw_KE",
  fr: "fr_FR",
  es: "es_ES",
  de: "de_DE",
  ja: "ja_JP",
  pt: "pt_PT",
};

/** hreflang always carries the seven languages plus x-default. */
const languageAlternates = Object.fromEntries([
  ...locales.map((locale) => [locale, localePath(locale)]),
  ["x-default", localePath(site.defaultLocale)],
]);

/**
 * One metadata builder for every locale. All fields live in a single object so
 * a page-level export cannot replace a nested object (such as openGraph) and
 * silently drop the image, URL or site name.
 */
export function buildMetadata(locale: Locale): Metadata {
  const d = dictionary(locale);
  const path = localePath(locale);
  const verificationToken = process.env.NEXT_PUBLIC_GSC_VERIFICATION_TOKEN;

  return {
    metadataBase: new URL(site.origin),
    title: { absolute: d.metaTitle },
    description: d.metaDescription,
    applicationName: site.name,
    authors: [{ name: "Andrew Aliela", url: "https://andrewaliela.com" }],
    alternates: { canonical: path, languages: languageAlternates },
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
      apple: "/apple-touch-icon.png",
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      locale: ogLocales[locale],
      title: d.metaTitle,
      description: d.metaDescription,
      images: [
        { url: "/og-image.png", width: 1200, height: 630, alt: d.metaTitle },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: d.metaTitle,
      description: d.metaDescription,
      images: ["/og-image.png"],
    },
    robots: { index: true, follow: true },
    // Emitted only when a token is supplied at build time. The client
    // integration is idempotent and will not add a second copy of this tag.
    other: verificationToken
      ? { "google-site-verification": verificationToken }
      : undefined,
  };
}
