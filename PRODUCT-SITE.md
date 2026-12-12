# Product website editing and release checklist

The existing MapState branding and logo are retained. Change the name in site.config.mjs when a rename is approved. Product release information lives in product.config.mjs.

## Pages

Product home /; Features /features/; About /about/; Download /download/; Support /support/; Privacy /privacy/; Terms /terms/; Documentation /docs/.

Documentation source files remain in src/content/docs at their original locations. The collection loader prefixes their generated IDs with docs/. Relative page links stay valid. Existing old guide URLs have redirect pages that preserve query strings and fragments. The original documentation home lives at /docs/. Starlight search, navigation, custom components, screenshots, and Earth Mode remain in place.

## Before a public release

- The TestFlight beta URL is configured in `product.config.mjs` as `betaUrl`. Home, desktop/mobile navigation, and download page use it.
- Add a verified Mac App Store URL, version, minimum macOS, hardware requirements, developer legal name, and support email in product.config.mjs.
- Add real macOS images under public/images/product/macos and set their paths in product.config.mjs. Documentation screenshots remain untouched.
- Verify all public capability descriptions against the release build. Catalog workflows are described as evolving rather than finished.
- Finalize the privacy policy and terms against the released app, its services, diagnostics, retention, deletion, license, developer identity, contact details, and effective date. The draft pages are noindex while legalVerified is false. Set legalVerified true only after the full page copy has been reviewed and completed; the flag does not verify content by itself.
- Publish before submitting policy/support URLs in App Store Connect. The pages have stable public routes, but local URLs and unverified drafts are not submission-ready.
- Run pnpm build and pnpm check:site. Existing GitHub Pages deployment instructions still apply, including SITE_URL and BASE_PATH.

Layouts and shared components: src/layouts/ProductLayout.astro, src/components/ProductNav.astro, ProductFooter.astro, and ProductScreenshot.astro. Product styling: src/styles/product.css; shared Earth palette: src/styles/earth.css.
