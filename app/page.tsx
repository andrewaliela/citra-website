import type { Metadata } from "next";
import { Welcome } from "@/components/welcome";
import { dictionary } from "@/lib/dictionaries";
import { locales } from "@/lib/i18n";
import { localePath } from "@/lib/site";

const d = dictionary("en");

export const metadata: Metadata = {
  title: { absolute: d.metaTitle },
  description: d.metaDescription,
  alternates: {
    canonical: "/",
    languages: Object.fromEntries([
      ...locales.map((l) => [l, localePath(l)]),
      ["x-default", "/"],
    ]),
  },
};

export default function Home() {
  return <Welcome locale="en" />;
}
