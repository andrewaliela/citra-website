import type { Metadata } from "next";
import { dictionary } from "@/lib/dictionaries";
import { localePath, site } from "@/lib/site";
import { locales } from "@/lib/i18n";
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.defaultLocale}>
      <body>{children}</body>
    </html>
  );
}
