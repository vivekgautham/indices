# Repository Agent Guidelines

## Versioning and Releases

- **Always bump version on changes**: Whenever making functional changes, fixes, or feature updates to the repository, ALWAYS bump the patch version across all version-tracking files:
  - `package.json`
  - `package-lock.json` (both root `version` and `packages[""].version`)
  - `src/constants/version.ts`
  - `index.html` (favicon query strings `?v=X.X.X`)

## Feature & Content Change Checklist

- **Verification on every change**: Run `npm run lint` (`--max-warnings 0`) and `npm run build` (`tsc && vite build && node scripts/generate-seo.js`). The build automatically regenerates `public/sitemap.xml`, `public/llms.txt`, `public/llms-full.txt`, `public/robots.txt`, `public/data/indices.json`, `public/data/exchanges.json`, and prerendered `dist/` HTML pages.
- **New feature or sub-tab on an existing page**:
  - Support URL query parameters (e.g., `?tab=...`) where useful for sharing/deep-linking.
  - Update `usePageSeo(...)` metadata on the page if the feature introduces major new keywords.
  - Update prerender copy, FAQ structured data, keywords, and `llms.txt` descriptions in `scripts/generate-seo.js` (and `index.html` meta/JSON-LD if it is a headline capability).
- **New top-level page / route**:
  - Register the lazy-loaded route (and any redirect aliases) in `src/App.tsx`.
  - Add navigation and footer links in `src/components/layout/AppNavbar.tsx` and `src/components/layout/SiteFooter.tsx`.
  - Add `usePageSeo(...)` in the new page component.
  - Add static prerendering, structured data, `sitemap.xml`, `llms.txt`, and `llms-full.txt` entries in `scripts/generate-seo.js` (and `scripts/ping-indexnow.js` if applicable).
- **New data or catalog content**:
  - Update the corresponding `src/data/*` dataset (and `src/data/providersData.ts` / `src/utils/stockAnalysis.ts` when adding new index providers or ETFs).
  - Update hardcoded milestone counts in `index.html` if catalog totals cross a threshold.

## Git and Remote Operations

- **NEVER push without explicit user permission**: Never execute `git push` (or push changes to any remote branch/repository) unless the user explicitly requests or approves a push in the conversation.
- **Keep changes local**: After editing files, verifying builds, and running tests, leave the changes local for user review. Never auto-push.
- **Commit message formatting**: In repositories enforcing commitlint (such as `commitlint.config.cjs`), always ensure commit messages strictly follow the configured rules (e.g., start with a capital letter and end with a period `.`).
