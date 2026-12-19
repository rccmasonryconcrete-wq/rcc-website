# RCC Masonry & Concrete website (rccmasonryconcrete.com)

Static site on GitHub Pages. Source is a React + Vite app (originally built on
Replit); every push to `main` runs `.github/workflows/deploy.yml`, which
builds the site and publishes it. Nothing needs to be uploaded by hand.

## How to make a change
1. Edit the source (pages live in `client/src/pages`, shared data in
   `client/src/data` and `shared/`, per-page SEO titles/descriptions in
   `server/meta.ts`, redirects in `shared/redirects.ts` + `shared/cities.ts`).
2. Check it builds: `npm ci && npm run build:static` (output goes to `site/`,
   which is git-ignored). The prerender prints `pages: N, redirects: N` and
   "no problems"; treat any listed problem as a failure.
3. Commit and push to `main`. The site is live 1–3 minutes later; watch the
   Actions tab for the "Build and publish website" run.

## Notes
- No emojis anywhere on the site, blog posts included: the owner says they make it
  look fake. Use plain words.
- `server/` is no longer deployed as a server. It is still used at build time:
  `server/meta.ts` (SEO tags), `server/sitemap.ts`, `server/ssr-fallback.ts`.
  The Express routes (review-request emails, CTA click tracking, admin page)
  do not run on GitHub Pages.
- Images imported as `@assets/...` come from `attached_assets/` (only files
  the code uses are kept). Public files (robots.txt, llms.txt, images/) are in
  `client/public/`.
- "Request a Quote" buttons link to the CRM form at https://rcccrm.com/intake/3.
- Custom domain is set in the repo's Pages settings; `CNAME` is also written
  by the prerender script.
- Keep owner-facing explanations in plain language — the owner is not a developer.

## Search (SEO) rules
- One page per search. Pages merged into a stronger one are listed in
  `RETIRED_PAGE_REDIRECTS` (`shared/redirects.ts`); don't recreate them.
- Don't put star-rating (`aggregateRating`) data in the search markup: Google
  doesn't allow a business to mark up its own rating. Showing it as text is fine.
- Fonts are served from `client/public/fonts`; the 3D driveway code loads only
  after the visitor scrolls. Keep both: they are what make phones load fast.
- The publish workflow tells Bing and others about new pages (IndexNow). Running
  it by hand from the Actions tab sends every page.
