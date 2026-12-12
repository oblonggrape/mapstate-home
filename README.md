# MapState website and documentation

**Product website guide: [PRODUCT-SITE.md](PRODUCT-SITE.md).** Product pages now occupy the site root; the original documentation is under `/docs/`. Release details and screenshot paths are editable in `product.config.mjs`.

An editable Astro + Starlight website with the existing app icon, local SVG section icons, responsive navigation, Auto/Light/Dark/Earth Mode appearances, built-in search, and a guided walkthrough with screenshots.

Choose **Earth Mode** in the top-right theme selector (inside **Menu** on mobile). The browser remembers your choice. The palette guide is under **Reference → Earth Mode**; source details are in [EARTH-MODE.md](EARTH-MODE.md).

**Start with [START-HERE.md](START-HERE.md).** It explains how to open, edit, and preview the site. **[PUBLISHING.md](PUBLISHING.md)** explains how to make it public using the included GitHub Pages workflow.

## Structure

```text
MapState-website/
├── src/
│   ├── assets/app-icon.png
│   ├── components/              # Home, icons, screenshots, footer
│   ├── content.config.ts
│   ├── content/docs/
│   │   ├── index.mdx
│   │   ├── getting-started/
│   │   ├── user-guide/
│   │   ├── training/
│   │   ├── reference/
│   │   └── help/
│   └── styles/custom.css
├── internal/                    # Local notes, ignored by Git
│   ├── architecture/
│   ├── data-model/
│   ├── cloudkit-sync/
│   ├── permissions/
│   └── design-decisions/
├── public/images/               # Public assets
│   └── screenshots/
├── templates/new-page.md        # Copy to create a guide
├── .github/workflows/deploy.yml
├── site.config.mjs              # Editable name and description
├── START-HERE.md
└── PUBLISHING.md
```

## Commands

Requires Node.js 24. Use `npx pnpm@11.25.0` in place of `pnpm` if pnpm is not installed.

```sh
pnpm install
pnpm dev
```

To check the production result, including search:

```sh
pnpm build
pnpm check:site
pnpm preview
```

To simulate deployment under a GitHub repository path:

```sh
SITE_URL=https://example.github.io BASE_PATH=/MapState-website pnpm build
BASE_PATH=/MapState-website pnpm check:site
BASE_PATH=/MapState-website pnpm preview
```

The check verifies generated local links/assets, the search index, and that source-only directories are absent from the deployment output. `internal/` is outside the content loader and the public asset directory. Its notes are also ignored by Git; ignored files are not a replacement for a private repository if you need to share them.

The website is static and has no analytics integration, contact-submission form, or database. Guides describe workflows that may change during beta development. TestFlight availability is configured in `product.config.mjs`.
