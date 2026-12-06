# AGENTS.md — citra-os-website

## Role

Showcase for Citra OS, an independent Andrew Aliela project at
`citra.andrewaliela.com`. It is not a company or product-marketing site; keep the
technical, terminal-first voice.

## Stack

Static Astro, nginx runtime, no client-side JavaScript. English at the root and
six locales under `/<locale>/`. Copy lives in `src/lib/dictionaries.ts`; the
`config` block and the boot prompt are literal and identical in every locale.

## Rules

- Keep seven locales, canonical URLs, eight hreflang alternates, OpenGraph,
  JSON-LD, `sitemap-index.xml` and `robots.txt` intact.
- Do not add dependencies for animation, icons, analytics or fonts.
- Security headers live in `nginx.conf`; do not weaken them.
- No internal detail in public copy.

## Verification

```bash
node scripts/check-secrets.mjs
node scripts/check-i18n.mjs
npm run check
npm run build
```

Then confirm `dist/index.html` plus `dist/<locale>/index.html` for the six
non-English locales.
