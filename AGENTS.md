<!-- bmad:context -->
<!-- Verified 2026-09-14 against f31dc9a08e7580ebb6a65a2bbb8976d349627f95. Managed by bmad-project-context; refreshes reconcile existing instructions before replacing this block. -->

## btree_sites

Static documentation and marketing websites for the b.tree ecosystem.
The pnpm workspace contains three Astro sites deployed to Bunny Storage/CDN.
Development and deployment documentation lives in `README.md`.

## Policy

- Work on `main`; do not introduce the application's beta promotion workflow.
- Use pnpm, not npm, and run commands from the workspace root.
- Keep sites separate; introduce a shared package only when a concrete need arises.

## Where things are

- Use `packages/btree_info` (`@btree/info`) for btree.at documentation, `packages/wizbee_info` (`wizbee_info`) for wiz-bee.com, and `packages/btree_tv` (`btree_tv`) for btree.tv.
- Keep GitHub Actions workflows under `.github/workflows/`, not inside packages.
- `mcp-registry/server.json` is the MCP Registry entry of the b.tree MCP server; the publish steps are in the private infra repository. Keep it equal to the server card in `packages/btree_info/public/.well-known/ai-catalog.json`.
- For btree_info redirects, check `packages/btree_info/astro.config.mjs` and `packages/btree_info/edge-script.ts`. The static-site upload does not deploy the edge script. After a merge to `main`, run `tofu apply` in `bunny/sites` of the infra repository: `edge-script.tf` downloads the script from GitHub and publishes it to Bunny script 68801.
- Coordinate application documentation with `HannesOberreiter/btree` (`apps/web` and `apps/server`); coordinate database infrastructure documentation with `HannesOberreiter/btree_database`.

## Site conventions

- Keep all sites statically generated. Use Astro components for layout and structure.
- For btree_info documentation, keep English and German pages paired: English URLs have no locale prefix; German URLs use `/de/`.
- Give paired pages the same English slug, for example `/features/hive-records/` and `/de/features/hive-records/`. HeadSEO links the hreflang pairs only through the `/de` prefix.
- Do not edit the app screenshots in `packages/btree_info/src/images/features/` by hand. Regenerate them with `scripts/screenshots/start-app.sh <btree checkout>`, `node scripts/screenshots/take.mjs`, then `scripts/screenshots/stop-app.sh`. The scripts use their own `shots-*` containers.
- The App Store screenshots of the iOS app (`btree/apps/ios`) come from `node scripts/screenshots/take-appstore.mjs`, with the same start and stop scripts. They go to the Git-ignored folder `appstore-screenshots/`, or to `SHOTS_APPSTORE_DIR`; fastlane in `btree/apps/ios` uploads them.
- The Play Store screenshots and the feature graphic of the Android app (`btree/apps/android`) come from `node scripts/screenshots/take-appstore.mjs --android`, with the same start and stop scripts. They go to the Git-ignored folder `playstore-screenshots/`, or to `SHOTS_PLAYSTORE_DIR`; fastlane in `btree/apps/android` uploads them.
- The btree.tv videos come from `scripts/videos/record.mjs`, one episode per file in `scripts/videos/episodes/`. `scripts/videos/upload.mjs` puts them on Bunny Stream and writes the ids, transcripts and thumbnails for `packages/btree_tv`; a new tutorial needs its entry in `packages/btree_tv/src/videos.json` first.
- Keep TailwindCSS limited to btree_info. Use its existing TailwindCSS 4 Vite integration and utility classes.
- Keep wizbee_info minimal: plain CSS in Astro `<style>` blocks, using the existing CSS custom properties rather than adding a framework.
- Use Astro's `<Image>` component for processed images in `src/assets/`; files in `public/` are copied as-is. Each package that builds images needs its own direct `sharp` dependency for pnpm resolution.
- btree_info writes a Markdown copy of each Markdown/MDX page to `<page URL>index.md` for AI agents (`src/markdown-pages.ts`). Text inside MDX components does not get into the copy.
- Preserve Pagefind indexing in btree_info: searchable content belongs inside an `<article data-pagefind-body>`, and page titles use `<title data-pagefind-meta="title">`.

## Deployment safety

- Keep site deployments independently path-filtered, with pushes to `main` and manual `workflow_dispatch` triggers.
- Preserve the order: checkout, pnpm setup/install, package build, Bunny Storage upload, then cache purge. Upload failures must prevent cache purge.
- For btree_info and wizbee_info, retain per-site concurrency groups and `scripts/upload-bunny.sh`. Upload non-HTML files first, HTML next, and root `index.html` last. Retain existing storage files for open clients.
- The btree_tv workflow and `scripts/bunny.sh upload` / `deploy` delete existing storage files before uploading. Treat these as destructive operations, not as the non-pruning info/WizBee deployment path.
- Read the relevant workflow and `README.md` for current actions, secrets, variables, and deployment commands.

## Running and verifying

- Use Node `>=22.12.0` and pinned pnpm `10.32.1` from `package.json`; deployment workflows use Node 24.
- Build btree_info through `pnpm --filter @btree/info build`; bare `astro build` skips its Pagefind indexing step.
- Use `pnpm test` for the repository's script tests; it does not build the sites.
- Use `pnpm lint` (oxlint and oxfmt, configured at the workspace root) for all packages. The oxfmt Astro formatter moves text that follows an inline element, such as `</a>.`, to a new line, which adds a visible space; protect such paragraphs with `<!-- prettier-ignore -->`.
- For local Bunny operations, use the root `.env` configuration described by `.env.example`.
- For release-news changes, inspect `scripts/generate-news.mjs` and `.github/workflows/generate-news.yml`; they consume frontend/backend releases and publish `packages/btree_info/public/news.json` and `packages/btree_info/public/changelog.json`.

<!-- /bmad:context -->
