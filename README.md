# Citra OS website

Showcase for Citra OS at `https://citra.andrewaliela.com`. This repository is
the public source of that website and is released under the MIT License; see
[LICENSE](LICENSE). The kernel source lives at
`https://github.com/andrewaliela/citra`.

Static **Astro** site in seven locales (English at the root; sw, fr, es, de, ja,
pt under `/<locale>/`). Copy lives in `src/lib/dictionaries.ts` and
`src/lib/privacy-copy.ts`. The page is complete without JavaScript; the only
client-side scripts are the reduced-motion-aware scroll reveal and the optional
WebGL hero scene. There are no analytics, trackers, cookies or third-party
scripts.

## Structure

```
src/components/Welcome.astro    home page sections, scope, release panel
src/components/Privacy.astro    privacy notice page
src/layouts/Legacy.astro        head, meta, JSON-LD, footer, script imports
src/lib/dictionaries.ts         copy in seven locales (boot log + config identical)
src/lib/privacy-copy.ts         privacy notice in seven locales
src/lib/seo.ts, site.ts, i18n.ts  URLs, hreflang, Open Graph, JSON-LD, locales
src/pages/index.astro           English
src/pages/[locale]/             the other six locales
src/scripts/                    motion reveal and hero scene
src/styles/                     terminal design system
scripts/                        copy, i18n, secret and mobile-scene checks
public/                         icons, manifest, robots.txt, security.txt, OG image
deploy/                         container deployment definitions
```

## How this was built

This website was built with an approximately 99% agentic workflow under Andrew Aliela’s direction and review.

## Local work

```bash
npm ci
npm run dev
```

## Checks

```bash
node scripts/check-secrets.mjs
node scripts/check-i18n.mjs
node scripts/check-copy.mjs
node --test scripts/check-mobile-scene.mjs
npm run check
npm run build
```

The build also runs `scripts/check-copy.mjs` before `astro build`.

## Deployment

Deployment is operator-managed. See `AGENTS.md` for the project contract.
