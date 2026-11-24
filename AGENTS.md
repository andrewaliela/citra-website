<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project role

This repository is the Raven OS showcase at `citra.andrewaliela.com`. Its public surface is carried over from the source website's welcome page. It is a static site: there is no application backend, database, authentication or client-side application. Keep it that way unless the owner explicitly changes the scope.

## Working rules

- Treat `lib/dictionaries.ts` as the single source of public copy. Do not hardcode user-facing strings in components.
- All seven locales carry complete, distinct translated copy in `lib/dictionaries.ts`. Do not reintroduce placeholder notices or English fallback copy.
- Do not add dependencies for animation, icons, analytics or external fonts. The showcase is static CSS and inline SVG.
- Preserve the seven locales, canonical/hreflang tags, `sitemap.ts`, `robots.ts`, security headers and the `/login -> /` redirect (declared in `next.config.ts`, enforced in `nginx.conf`).
- Remember that `output: "export"` has no Next.js server: config redirects, headers and meta-refresh cannot provide runtime behavior. Runtime routing and headers belong in `nginx.conf`.
- Do not add secrets, environment files with credentials, or external service integrations.
- No document in `docs/` may reference another project. Keep the twelve-document scaffold and the standard footer in each.
- Documentation must state evidence status honestly: implemented and verified, approved intent, or scaffold/undefined. Where docs and verified behavior disagree, behavior wins and the doc is fixed.

## Verification before claiming completion

Run all of these and report the actual result:

```bash
npm run lint
npm run build
node scripts/check-secrets.mjs
node scripts/check-i18n.mjs
```

Also assert that `out/sitemap.xml`, `out/robots.txt`, `out/index.html` and all six locale `index.html` files exist.
