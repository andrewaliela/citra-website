// Verify every locale has a dictionary and report which are human-reviewed.
import { readFileSync } from "node:fs";
const src = readFileSync("lib/dictionaries.ts", "utf8");
const locales = ["en", "sw", "fr", "es", "de", "ja", "pt"];
let bad = 0;
for (const l of locales) {
  if (!new RegExp(`^\\s{2}${l}:`, "m").test(src)) {
    console.error("missing dictionary:", l);
    bad++;
  }
}
const field = (name) =>
  (src.match(new RegExp(`${name}: Locale\\[\\] = \\[([^\\]]*)\\]`)) || [, ""])[1]
    .split(",")
    .map((s) => s.trim().replace(/["']/g, ""))
    .filter(Boolean)
    .join(", ");
console.log("reviewed locales:", field("reviewedLocales") || "(none)");
console.log("placeholder locales (awaiting human translation):", field("placeholderLocales") || "(none)");
if (bad) process.exit(1);
console.log("check-i18n: passed");
