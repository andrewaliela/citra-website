# raven-os-website

The Raven OS showcase at `citra.andrewaliela.com`.

It serves one static, SEO-complete showcase page in seven languages (en, sw, fr, es, de, ja, pt). The public surface is carried over from the source website: a presentation of a bare-metal x86 operating system with a hero and boot log, about and architecture block, eight feature cards, six specifications, a get-started call to action and a footer. There is no backend, no database and no client-side application.

## Local development

```bash
npm ci
npm run dev      # http://localhost:3000
```

## Verification

```bash
npm run lint
npm run build
node scripts/check-secrets.mjs
node scripts/check-i18n.mjs
```

`npm run build` writes a fully static site to `out/`, including `sitemap.xml`, `robots.txt` and a locale `index.html` for each of the seven languages. A warning that `redirects` are not applied under `output: "export"` is expected; the published `/login -> /` redirect is enforced in `nginx.conf`.

## Content and locales

- `lib/dictionaries.ts` holds all public copy, with distinct translations for all seven locales.
- A first visit to `/` uses the browser language to select a supported locale; the compact header menu stores an explicit choice in localStorage so it wins over later detection. `scripts/check-i18n.mjs` verifies that every locale has distinct copy. Translations are agent-written and have not had external human-language review.
- `lib/site.ts` defines the canonical origin (`NEXT_PUBLIC_SITE_ORIGIN` overrides the default) and locale URL paths.

## Assets

`public/favicon.svg` was carried over verbatim. The source's `apple-touch-icon.png` and `og-image.png` were not retrievable through the read-only source interface and remain an open gap.

## Deployment

Docker Compose is the deployment unit. CI validates and builds on pull requests, then deploys the built image to Raven's own staging or production host on a push to the matching branch through the host's shared `deploy-project.sh`. No external provider is used.

## Documentation

`docs/` holds the twelve project documents. Start with `docs/prd.md` for scope and `docs/testing-plan.md` for verification evidence.
