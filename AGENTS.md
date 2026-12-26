# AGENTS.md, citra-website

## Role

Showcase for Citra OS, an independent Andrew Aliela project at
`citra.andrewaliela.com`. It is not a company or product-marketing site; keep the
technical, terminal-first voice. The website is open source under the MIT
License at `https://github.com/andrewaliela/citra-website`.

## Stack

Static Astro, nginx runtime, English at the root and six locales under
`/<locale>/`. Copy lives in `src/lib/dictionaries.ts` and
`src/lib/privacy-copy.ts`; the `config` block and the boot prompt are literal and
identical in every locale. Client-side JavaScript consists of the scroll
reveal and optional WebGL hero scene, both skipped for reduced motion.

## Rules

- Keep seven locales, canonical URLs, eight hreflang alternates, OpenGraph,
  JSON-LD, `sitemap-index.xml` and `robots.txt` intact.
- Do not add dependencies for animation, icons, analytics or fonts.
- Do not add analytics, trackers, cookies or third-party scripts.
- Keep counts and facts aligned with the kernel repository: 3,205 lines across
  30 files in `src/`, 24 host tests, 15 shell commands, release tag `v0.1.1`.
- Security headers live in `nginx.conf`; do not weaken them.
- No internal detail, deployment mechanics, secrets or agent instructions in
  public copy or files.

## Verification

```bash
node scripts/check-secrets.mjs
node scripts/check-i18n.mjs
node scripts/check-copy.mjs
node --test scripts/check-mobile-scene.mjs
npm run check
npm run build
```

Then confirm `dist/index.html` plus `dist/<locale>/index.html` for the six
non-English locales.
