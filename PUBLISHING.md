# Make the website public

This website has a dedicated Git repository, `oblonggrape/mapstate-home`, separate from the app. The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and publishes to GitHub Pages after you enable Pages and push the setup files. Live deployment status must be checked on GitHub.

Before publishing a product release, complete the release details, macOS screenshots, support contact, and legal verification items in `PRODUCT-SITE.md`. The Privacy Policy and Terms pages are clearly labeled drafts until completed.

## 1. Review your local preview

Follow `START-HERE.md`. Update the site name, check the walkthrough text against your current app build, and add any screenshots you want to include.

Anything in `src/content/docs/` and `public/` can appear on the live website. The `internal/` notes are excluded from the build and ignored by Git, apart from empty folder markers. If you later need shared internal documentation, use a separate private repository.

## 2. Commit the publishing setup with GitHub Desktop

The repository root is `/Users/db/Documents/GitHub/workstate-website/mapstate-home`.

1. Open that repository in GitHub Desktop. The parent `workstate-website` folder is not the repository.
2. Review the restored hidden setup files: `.github/workflows/deploy.yml`, `.gitignore`, `.nvmrc`, and `.env.example`.
3. The cleanup removes previously committed `node_modules/`, `dist/`, and Finder metadata from Git tracking. Local dependencies and build output remain on disk; `.gitignore` prevents adding them again. Earlier commits still retain their original files.
4. Review the TestFlight beta buttons and documentation link corrections.
5. Commit the changes and push `main` to `oblonggrape/mapstate-home`.

Creating or publishing a GitHub repository does not itself deploy an Astro website. Complete the Pages setup below.

## 3. Enable GitHub Pages

1. Open the new repository on GitHub.
2. Choose **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Open **Actions → Publish documentation → Run workflow** and run it on `main`.
5. Wait for both **build** and **deploy** to succeed.
6. Open **Settings → Pages** again and use the live link GitHub shows.

The address will usually look like `https://YOUR-USERNAME.github.io/MapState-website/`. This is an example, not an existing live site.

The workflow reads the correct site origin and base path from GitHub Pages. You do not need to enter your username or repository name in the source code.

## 4. Publish later edits

1. Edit a Markdown file or add an image.
2. Preview the change locally.
3. In GitHub Desktop, commit and **Push origin** to `main`.
4. Check the Actions tab. The website rebuilds and updates automatically after a successful deployment.

For simple text changes, you can also use GitHub's web editor to edit an existing Markdown file and commit it to `main`.

## 5. Add a custom domain later (optional)

You can launch with the GitHub address first.

1. Buy or use a domain you control.
2. In **Settings → Pages**, add your custom domain.
3. Follow GitHub's instructions to set the DNS records at your domain provider.
4. Add `public/CNAME` with just the domain name on one line, such as `docs.your-domain.com`.
5. Commit and push, then run the workflow again so it reads the updated domain.
6. Enable **Enforce HTTPS** when GitHub makes it available.

The workflow uses GitHub's domain configuration to build at the correct base path.

## Common fixes

| Problem | What to check |
| --- | --- |
| First workflow fails before building | Enable Pages with **GitHub Actions** as its source, then run the workflow again. |
| No workflow starts after pushing | Confirm that you pushed to `main`, or update the branch name in the workflow. |
| Local `node` / `npx` command not found | Install Node.js 24 and reopen Terminal. |
| Search is unavailable in development | Run a production build and use `preview`; search is generated during the build. |
| Broken link or missing image fails the build | Read the missing path in the `check:site` output and correct the source URL or filename. |
| Internal files show in GitHub Desktop | Check `.gitignore`; do not force-add those files. Move previously tracked notes into a separate private repository. |

## Another static host

Use Node.js 24, install with `npx pnpm@11.25.0 install --frozen-lockfile`, build with `npx pnpm@11.25.0 build`, and publish only `dist/`. Set `SITE_URL` to your real origin and `BASE_PATH` to `/` (or your actual subdirectory) in the host's build environment. No database or server is needed.

## Official instructions

- [Astro: deploy to GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
- [GitHub: configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub: custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)
- [Starlight: editing documentation pages](https://starlight.astro.build/guides/pages/)
