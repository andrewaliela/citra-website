// Every locale must carry the full Citra OS dictionary. The `config` block and
// boot prompt are identical by design; everything else is translated.
import { readFileSync } from "node:fs";

const locales = ["en", "sw", "fr", "es", "de", "ja", "pt"];
const src = readFileSync("src/lib/dictionaries.ts", "utf8");
const required = [
  "metaTitle", "metaDescription", "brand", "navSource", "heroEyebrow", "heroTitle", "heroTitleAccent",
  "heroTagline", "heroBody", "terminalLabel", "bootLog", "languageLabel", "aboutLabel",
  "aboutHeading", "aboutBody1", "aboutBody2", "configLabel", "configArch", "config",
  "featuresLabel", "featuresHeading", "featuresBody", "features", "specsLabel", "specsHeading",
  "specs", "scannerLabel", "scannerHeading", "scannerBody", "scannerPoints", "evidenceLabel",
  "evidenceHeading", "evidenceBody", "evidenceCaption", "evidenceNote", "limitsLabel",
  "limitsHeading", "limitsBody", "limits", "roadmapLabel", "roadmapHeading", "roadmapBody",
  "roadmap", "ctaLabel", "ctaHeading", "ctaBody", "ctaPrimary", "ctaSecondary", "footerLeft",
  "footerRight", "disclaimer",
];

let failures = 0;
for (const locale of locales) {
  const start = src.indexOf(`\nconst ${locale}: Dictionary = {`);
  if (start === -1) { console.error(`missing locale ${locale}`); failures++; continue; }
  const next = src.indexOf("\nconst ", start + 5);
  const body = src.slice(start, next === -1 ? undefined : next);
  for (const key of required) {
    if (!new RegExp(`\\b${key}:`).test(body)) { console.error(`missing ${key} in ${locale}`); failures++; }
  }
}
if (failures) { console.error(`check-i18n: ${failures} failure(s)`); process.exit(1); }
console.log(`check-i18n: passed — ${locales.join(", ")}`);
