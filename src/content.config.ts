import { defineCollection } from 'astro:content';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({ loader: docsLoader({ generateId: ({ entry }) => { const slug = entry.replace(/\.(md|mdx|markdown)$/, '').replace(/\/index$/, ''); return slug === '404' ? '404' : slug === 'index' ? 'docs' : `docs/${slug}`; } }), schema: docsSchema() }),
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};
