# Citra OS website

Showcase for Citra OS at `citra.andrewaliela.com`.

Static **Astro** site in seven locales (English at the root; sw, fr, es, de, ja,
pt under `/<locale>/`). The boot log and config panel are plain HTML and CSS;
no client-side JavaScript ships.

## Structure

```
src/lib/dictionaries.ts   copy in seven locales (boot log + config identical by design)
src/layouts/Base.astro    head, top bar, language switch, all sections
src/styles/global.css     terminal design system
src/pages/index.astro     English
src/pages/[locale]/       the other six locales
```

## Local work

```bash
npm ci
npm run dev
```

## Checks

```bash
node scripts/check-secrets.mjs
node scripts/check-i18n.mjs
npm run check
npm run build
```

## Deployment

Deployment is operator-managed. See `AGENTS.md` for the project contract.
