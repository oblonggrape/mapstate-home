# Earth Mode reference

Earth Mode is available in the MapState website's theme selector, alongside Auto, Light, and Dark. The browser remembers the choice. On mobile, open Menu to find the selector.

The public palette and usage guide is `src/content/docs/reference/earth-mode.mdx`, available at `/reference/earth-mode/` in the local website.

The existing app's palette is defined in `../JobState/JobState/Presentation/AppAppearance.swift`, in `EarthColor`. Its shared surface roles are in `AppTheme`. The app uses exact, opaque sRGB colors; the foundational palette does not use derived hues or opacity.

## Exact palette

| Name | Hex | Existing app use |
| --- | --- | --- |
| Soil | `#795548` | Structure, separators, supporting surfaces |
| Vegetation | `#388E3C` | Content surfaces and table rows |
| Water | `#1976D2` | Canvas, navigation, table headers |
| Flowers | `#C62828` | Destructive action surfaces |
| Sunlight | `#FBC02D` | Emphasis, selection edges, resize grips |
| Wildflowers | `#7B1FA2` | Selected table rows |

The app's palette uses white text on all of these colors except Sunlight, which uses black text. The website uses black text on both Vegetation and Sunlight, and white text on the other colors, so its smaller text remains readable. White and black are text colors in addition to the six foundational colors.

## Reusable CSS tokens

The loaded palette tokens and theme rules live in `src/styles/earth.css`.

```css
--earth-soil: #795548;
--earth-vegetation: #388E3C;
--earth-water: #1976D2;
--earth-flowers: #C62828;
--earth-sunlight: #FBC02D;
--earth-wildflowers: #7B1FA2;
--earth-ink: #ffffff;
--earth-ink-on-sunlight: #000000;
```

## Website mapping

The website uses the same palette with surface roles suited to its documentation layout.

- **Page canvas and top header:** Water.
- **Sidebar, supporting panels, tables, code examples, and separators:** Soil.
- **Home-page guide cards and map illustration:** Vegetation.
- **Selected navigation item:** Wildflowers with a Sunlight edge.
- **Primary action and search highlights:** Sunlight, using black text on yellow surfaces. Keyboard focus uses a white outline with a black outer edge.
- **Destructive or error treatment:** Flowers where appropriate, retaining explicit labels and icons.
- **Text:** White on Water, Soil, Flowers, and Wildflowers; black on Vegetation and Sunlight.

Match the exact palette when Earth Mode is active. Check existing pale icon backgrounds, muted text, shadows, map artwork, code blocks, callouts, tables, and screenshot captions so they fit the selected theme. Keep screenshots in their original colors.

## Implementation files

| File | Purpose |
| --- | --- |
| `src/styles/earth.css` | Exact palette and Earth Mode styling. |
| `src/scripts/theme.js` | Saved preference, system appearance, and synchronized selectors. |
| `src/components/ThemeProvider.astro` | Applies the saved choice in the page head, before content paints. |
| `src/components/ThemeSelect.astro` | Accessible selector for desktop and mobile. |
| `src/components/EarthPalette.astro` | Six labeled color swatches. |
| `src/content/docs/reference/earth-mode.mdx` | Public-facing palette and usage reference. |

Earth Mode uses `data-appearance="earth"` on the document, with Starlight's supported `data-theme="dark"` underneath for compatible component behavior. The separate browser preference key is `MapState-theme`. Existing Starlight appearance choices are respected on the first visit. If storage is unavailable, the selector still works for the current page.

The theme should preserve content, page URLs, and navigation behavior. It does not recolor the app, change project data, or change map-layer styling.

## Where to maintain this reference

Keep this source reference and the public Earth Mode page in sync when the palette or surface roles change.
