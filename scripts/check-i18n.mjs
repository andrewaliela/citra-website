// Verify every locale has a dictionary with distinct, real copy.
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

if (/placeholder|translation pending/i.test(src)) {
  console.error("placeholder machinery still present in lib/dictionaries.ts");
  bad++;
}

// A locale must carry its own editorial copy, not a copy of another locale.
const fieldValues = (field) => {
  const re = new RegExp(
    `^\\s{2}${field}:\\s*(?:"([^"]*)"|\\n\\s*"([^"]*)")`,
    "gm",
  );
  return [...src.matchAll(re)].map((match) => match[1] ?? match[2]);
};

for (const field of ["metaDescription", "heroTagline", "aboutHeading", "ctaHeading"]) {
  const values = fieldValues(field);
  if (values.length !== locales.length) {
    console.error(`${field}: expected ${locales.length} values, found ${values.length}`);
    bad++;
  } else if (new Set(values).size !== values.length) {
    console.error(`${field}: duplicate copy across locales`);
    bad++;
  }
}

if (bad) process.exit(1);
console.log("locales:", locales.join(", "));
console.log("check-i18n: passed — all dictionaries present with distinct copy");
