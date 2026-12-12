# Start here

This is your website folder. It is separate from the companion iPhone/Mac app.

## 1. Open the site

This starter needs **Node.js 24**. If `node --version` is not available in your Terminal, install the Node.js 24 LTS installer from [nodejs.org](https://nodejs.org/), then reopen Terminal.

Open Terminal and run:

```sh
cd /Users/db/Documents/GitHub/workstate-website/mapstate-home
npx pnpm@11.25.0 install
npx pnpm@11.25.0 dev
```

The terminal prints a local address, usually `http://127.0.0.1:4321/`. Open that address in your browser. Leave the terminal running while you edit. Press **Control C** to stop it.

Commands elsewhere in these guides use `pnpm` for brevity. If you have not installed pnpm globally, replace `pnpm` with `npx pnpm@11.25.0`.

## 2. Make your first change

1. Open this folder in your code editor (for example, Visual Studio Code).
2. Open `src/content/docs/getting-started/overview.md`.
3. Change a sentence below the metadata block and save.
4. Look at the browser. Your change should appear automatically.

## 3. Make it your own

| What you want to change | Where to edit |
| --- | --- |
| Site name, description, footer tagline | `site.config.mjs` |
| Home page text and section cards | `src/components/Home.astro` |
| Home page search description and title | `src/content/docs/index.mdx` |
| Guides and other page text | `src/content/docs/` |
| First-visit walkthrough | `src/content/docs/training/first-field-visit.mdx` |
| Screenshots | `public/images/screenshots/` |
| App logo | `src/assets/app-icon.png` and `public/images/app-icon.png` |
| Section icon drawings | `src/components/Icon.astro` |
| Colors and layout | `src/styles/custom.css` |
| Earth Mode colors and rules | `src/styles/earth.css` and `EARTH-MODE.md` |

The app repository uses **MapState** branding. The website uses **MapState** as requested. To switch, change `site.config.mjs`, then review page titles and guide wording.

Choose **Earth Mode** in the website's theme selector to use the app's six-color palette. On mobile, the selector is at the bottom of **Menu**. Your browser remembers the choice. The public palette guide is under **Reference → Earth Mode**.

## 4. Add a screenshot

Put `project-map.png` in `public/images/screenshots/`. Open the first-visit walkthrough and replace a screenshot placeholder with:

```mdx
<Screenshot title="The project map" src="images/screenshots/project-map.png" alt="A demo project's map with work records and reference parcels" />
```

Screenshot spaces are intentional placeholders, not real app screenshots.

## 5. Add a guide

Copy `templates/new-page.md` into any section under `src/content/docs/`, give it a name like `sharing.md`, and edit the text. It automatically appears in that section's sidebar.

## 6. Preview the finished build

Stop the development server with Control C, then run:

```sh
npx pnpm@11.25.0 build
npx pnpm@11.25.0 check:site
npx pnpm@11.25.0 preview
```

Use the address printed in Terminal. Search is generated during the build and works in this preview.

## 7. Put it online

Follow **PUBLISHING.md** in this folder. It walks through GitHub Desktop, GitHub Pages, and the address you can share. The publishing workflow is already included; nothing has been pushed or published for you.

## Internal notes

Your requested `internal/architecture`, `data-model`, `cloudkit-sync`, `permissions`, and `design-decisions` folders are ready. These are outside the website build and their contents are ignored by Git. They remain local unless you store them in a separate private repo.

Only put public material in `src/content/docs/` and `public/`.
