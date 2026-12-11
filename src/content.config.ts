import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { technologyIds } from './data/technologies';

/**
 * Projects — the single source for Selected Work, Currently Building,
 * the work index and every case study page.
 * The full record (status, year, stack, links, order…) lives once, in English:
 * `src/content/projects/en/<slug>.mdx`.
 */
const projects = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/projects',
    // Keep the locale folder in the id (`en/cryptovigil`); the URL slug comes from frontmatter.
    generateId: ({ entry }) => entry.replace(/\.mdx?$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      slug: z.string().regex(/^[a-z0-9-]+$/),
      summary: z.string(),
      category: z.string(),
      type: z.enum(['own', 'client', 'collaboration']).optional(),
      status: z.enum(['live', 'in-development', 'maintenance', 'archived']).optional(),
      year: z.string().optional(),
      order: z.number(),
      /** primary → full-width feature, secondary → large paired card, none → index row. */
      featured: z.enum(['primary', 'secondary']).optional(),
      /** Placeholder artwork shown until real screenshots exist. */
      visual: z.enum(['dashboard', 'storefront', 'editorial', 'calendar', 'terminal', 'pipeline']),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** `contain` shows the whole image centred on a panel (for phone screenshots). */
      coverFit: z.enum(['cover', 'contain']).default('cover'),
      gallery: z.array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() })).default([]),
      role: z.string().optional(),
      contributions: z.array(z.string()).default([]),
      stack: z.array(z.enum(technologyIds)).default([]),
      links: z.object({ live: z.url().optional(), repo: z.url().optional() }).default({}),
      /** Only verified, sourced numbers. Leave empty otherwise. */
      results: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      /** Set to show the project in Currently Building. */
      building: z.object({ focus: z.string(), updated: z.coerce.date() }).optional(),
      confidential: z.string().optional(),
      seo: z.object({ title: z.string().optional(), description: z.string().optional(), ogImage: z.string().optional() }).default({}),
      draft: z.boolean().default(false),
    }),
});

/**
 * Translations of a project: only the words. Everything structural is taken
 * from the English record with the same `slug`.
 * Files live in `src/content/project-translations/<locale>/<slug>.mdx`.
 */
const projectTranslations = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/project-translations',
    generateId: ({ entry }) => entry.replace(/\.mdx?$/, ''),
  }),
  schema: z.object({
    slug: z.string(),
    title: z.string().optional(),
    summary: z.string(),
    category: z.string().optional(),
    role: z.string().optional(),
    contributions: z.array(z.string()).optional(),
    buildingFocus: z.string().optional(),
    confidential: z.string().optional(),
    coverAlt: z.string().optional(),
    /** Alt text / captions for the gallery, by position. */
    gallery: z.array(z.object({ alt: z.string(), caption: z.string().optional() })).optional(),
    seo: z.object({ title: z.string().optional(), description: z.string().optional() }).default({}),
  }),
});

export const collections = { projects, projectTranslations };
