# Publish MapState updates

Public website: [oblonggrape.com/mapstate/](https://oblonggrape.com/mapstate/).
Documentation: [oblonggrape.com/mapstate/docs/](https://oblonggrape.com/mapstate/docs/).

This site keeps its source in `oblonggrape/mapstate-home`, separate from the app.
The `oblonggrape/oblonglabs` deployment builds this repository from `main` with
`SITE_URL=https://oblonggrape.com` and `BASE_PATH=/mapstate/`, then includes its
output in the shared domain.

## Preview and check

Follow `START-HERE.md` to edit the site. To check the production base path:

```sh
SITE_URL=https://oblonggrape.com BASE_PATH=/mapstate/ pnpm build
BASE_PATH=/mapstate/ pnpm check:site
BASE_PATH=/mapstate/ pnpm preview
```

Use Node.js 24 and install dependencies with `npx pnpm@11.25.0 install --frozen-lockfile`.
Use `npx pnpm@11.25.0` in place of `pnpm` if it is not installed.
Search is generated during the production build and can be checked in preview.

Anything in `src/content/docs/` and `public/` can appear on the live website.
The `internal/` notes are excluded from the build and ignored by Git, apart from
empty folder markers. Keep shared internal documentation in a private repository.

Before publishing a product release, complete the release details, macOS
screenshots, support contact, and legal verification items in `PRODUCT-SITE.md`.
The Privacy Policy and Terms pages remain labeled drafts until completed.

## Update the public site

1. Preview your edits and run the production checks above.
2. In GitHub Desktop, open the `mapstate-home` repository, review the changes,
   commit them, and **Push origin** to `main`.
3. Open [Oblong Labs Actions](https://github.com/oblonggrape/oblonglabs/actions).
4. Choose **Deploy website to GitHub Pages → Run workflow** on `main`.
5. Wait for both **build** and **deploy** to succeed, then check
   [the public site](https://oblonggrape.com/mapstate/).

A push to `main` in `oblonglabs` also rebuilds all three sites. A push to
`mapstate-home` alone does not refresh the shared domain.

## Standalone GitHub Pages copy

The workflow in this repository continues to build a separate GitHub Pages copy.
It reads that copy's origin and base path from GitHub Pages automatically.
To enable or rebuild it, select **Settings → Pages → GitHub Actions**, then run
**Actions → Publish documentation → Run workflow**. This is separate from the
public address above, which is published by `oblonglabs`.

## Common fixes

| Problem | What to check |
| --- | --- |
| Shared domain still shows old content | Push the product changes to `main`, then run the `oblonglabs` deployment. |
| Broken link or missing image fails the build | Correct the source URL or filename reported by `check:site`. |
| Search is unavailable in development | Build and preview; the search index is generated during the build. |
| Internal files show in GitHub Desktop | Check `.gitignore`; do not force-add internal files. |
| Standalone Pages workflow fails before building | Enable GitHub Pages with GitHub Actions as its source. |

## Another static host

Use Node.js 24, install with `npx pnpm@11.25.0 install --frozen-lockfile`, build
with `npx pnpm@11.25.0 build`, and publish only `dist/`. Set `SITE_URL` to the
host's origin and `BASE_PATH` to its deployment subdirectory. No database or
server is needed.
