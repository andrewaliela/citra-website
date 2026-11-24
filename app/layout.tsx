import type { Metadata } from "next";
import { dictionary } from "@/lib/dictionaries";
import { locales } from "@/lib/i18n";
import { LOCALE_STORAGE_KEY } from "@/lib/locale-preference";
import { localePath, site } from "@/lib/site";
import "./globals.css";

const d = dictionary(site.defaultLocale);

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: { default: d.metaTitle, template: `%s | ${site.name}` },
  description: d.metaDescription,
  alternates: {
    canonical: "/",
    languages: Object.fromEntries([
      ...locales.map((l) => [l, localePath(l)]),
      ["x-default", "/"],
    ]),
  },
  icons: { icon: "/favicon.svg" },
  openGraph: { type: "website", siteName: site.name, locale: "en_GB" },
  robots: { index: true, follow: true },
};

/**
 * Runs before hydration so a first-time visitor with, for example, a French
 * browser lands directly on /fr/ instead of flashing the English page. A
 * stored choice (set by the toggle) always wins over browser detection.
 * Static export has no server, so this belongs in the document, not in a
 * Next.js redirect or middleware.
 */
const browserLocaleScript = `
(function () {
  try {
    var supported = ${JSON.stringify(locales)};
    var key = ${JSON.stringify(LOCALE_STORAGE_KEY)};
    var parts = window.location.pathname.split("/").filter(function (part) {
      return part.length > 0;
    });
    var segment = parts.length ? parts[0] : "";

    if (supported.indexOf(segment) !== -1) {
      document.documentElement.lang = segment;
      return;
    }
    if (parts.length !== 0) return;

    var stored = window.localStorage.getItem(key);
    if (stored && supported.indexOf(stored) !== -1) return;

    var candidates =
      navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language || ""];
    var chosen = "en";
    for (var i = 0; i < candidates.length; i++) {
      var base = String(candidates[i] || "").toLowerCase().split("-")[0];
      if (supported.indexOf(base) !== -1) {
        chosen = base;
        break;
      }
    }
    window.localStorage.setItem(key, chosen);
    if (chosen !== "en") window.location.replace("/" + chosen + "/");
  } catch (error) {
    // Storage or navigation may be blocked; the English page still works.
  }
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.defaultLocale}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: browserLocaleScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
