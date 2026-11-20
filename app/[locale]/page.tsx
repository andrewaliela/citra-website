import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Welcome } from "@/components/welcome";
import { dictionary } from "@/lib/dictionaries";
import { isLocale, locales } from "@/lib/i18n";
import { localePath } from "@/lib/site";

export function generateStaticParams() {
  return locales.filter((l) => l !== "en").map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = dictionary(locale);
  return {
    title: { absolute: d.metaTitle },
    description: d.metaDescription,
    alternates: {
      canonical: localePath(locale),
      languages: Object.fromEntries([
        ...locales.map((l) => [l, localePath(l)]),
        ["x-default", "/"],
      ]),
    },
    openGraph: { locale: locale.replace("-", "_") },
  };
}

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <Welcome locale={locale} />;
}
