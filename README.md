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
- `lib/site.ts` defines the canonical origin (default `https://citra.andrewaliela.com`, overridable at build time with `NEXT_PUBLIC_SITE_ORIGIN`) and locale URL paths.
- `lib/seo.ts` builds the full metadata object for each locale from the dictionary: title, description, canonical, seven hreflang alternates plus `x-default`, complete OpenGraph and Twitter tags, robots, icons and the Andrew Aliela author attribution.

## Assets

`public/favicon.svg` was carried over verbatim. `public/apple-touch-icon.png` (180x180) and `public/og-image.png` (1200x630) are simple locally generated graphics, not photography and not copied from any other project's assets.

## Optional analytics (build-time configuration)

All integrations are disabled unless their build-time environment variable is set. Unset values produce no third-party IDs, tokens, scripts or verification tags in the built HTML; the client component renders nothing and performs no network calls.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel ID; loads the vendor `fbevents.js` snippet and records a page view. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics measurement ID; loads `gtag.js` and sends the config event. |
| `NEXT_PUBLIC_GSC_VERIFICATION_TOKEN` | Google Search Console HTML verification token; emitted as `google-site-verification` in the static head (the client copy is idempotent). |

These are `NEXT_PUBLIC_*` values, so Next.js inlines them at build time. The Dockerfile accepts them as build arguments of the same name and forwards them to `npm run build`; local builds read them from the shell environment. Supply them only when the corresponding accounts and IDs are available — never commit them.

## Deployment

Docker Compose is the deployment unit. CI validates and builds on pull requests, then deploys the built image to Raven's own staging or production host on a push to the matching branch through the host's shared `deploy-project.sh`. No external provider is used.

## Documentation

`docs/` holds the twelve project documents. Start with `docs/prd.md` for scope and `docs/testing-plan.md` for verification evidence.
