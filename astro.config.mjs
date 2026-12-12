import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { site } from './site.config.mjs';

// The Pages workflow sets these for both repository sites and custom domains.
// Local preview works at / without any configuration.
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base,
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'MapState',
      description: 'MapState',
      logo: { src: './src/assets/app-icon.png', replacesTitle: false },
      favicon: '/images/app-icon.png',
      customCss: ['./src/styles/custom.css', './src/styles/earth.css'],
      components: {
        Header: './src/components/DocsHeader.astro',
        Footer: './src/components/Footer.astro',
        PageTitle: './src/components/PageTitle.astro',
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
      sidebar: [
        { label: 'Documentation home', slug: 'docs' },
        { label: 'Getting started', items: [{ autogenerate: { directory: 'getting-started' } }] },
        { label: 'User guide', items: [{ autogenerate: { directory: 'user-guide' } }] },
        { label: 'Training', items: [{ autogenerate: { directory: 'training' } }] },
        { label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }], collapsed: true },
        { label: 'Help', items: [{ autogenerate: { directory: 'help' } }], collapsed: true },
      ],
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      credits: false,
    }),
  ],
});
