import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { linkTypeList } from '~/lib/links';

/**
 * Astro content collection schemas mirror the tech-neutral project model in
 * `AGENTS.md`. Keep this file focused on shaping and validating content; avoid
 * presentation-specific concerns so the content layer remains portable.
 */

const localizedString = z.union([
  z.string(),
  z.object({
    en: z.string(),
    de: z.string().optional(),
  }),
]);

const linkSchema = z.object({
  rel: z.enum(linkTypeList).optional().default('other'),
  label: z.string().optional(),
  url: z.url(),
  icon: z.string().optional(), // Optional override/icon path or URL
  iconDark: z.string().optional(),
});

const imageSchema = z.object({
  src: z.string(),
  alt: z.string(),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
});

const mediaSchema = z
  .object({
    social_card: imageSchema.optional(),
    images: z
      .array(imageSchema.extend({ alt: localizedString }))
      .default([])
      .optional(),
  })
  .optional();

const datesSchema = z
  .object({
    created: z.string().optional(),
    updated: z.string().optional(),
    started: z.string().optional(),
    completed: z.string().optional(),
  })
  .optional();

/**
 * Project entries contain localized text, optional media, and external metadata
 * used to hydrate list/detail pages. Fields align with the shared content model.
 */
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.mdx' }),
  schema: z.object({
    id: z.string(),
    title: localizedString,
    summary: localizedString,
    indexSummary: localizedString.optional(),
    description: localizedString.optional(),
    status: z.enum(['planned', 'active', 'completed', 'archived']).default('active').optional(),
    tags: z.array(z.string()).default([]),
    categories: z.array(z.string()).default([]).optional(),
    roles: z.array(z.string()).default([]).optional(),
    skills: z.array(z.string()).default([]).optional(),
    links: z.array(linkSchema).default([]),
    media: mediaSchema,
    dates: datesSchema,
    metrics: z
      .object({
        stars: z.number().nonnegative().optional(),
        downloads: z.number().nonnegative().optional(),
        users: z.number().nonnegative().optional(),
      })
      .partial()
      .optional(),
    featured: z.boolean().default(false).optional(),
    priority: z.number().int().nonnegative().optional(),
    visibility: z.enum(['public', 'private']).default('public'),
    external: z
      .object({
        github: z
          .object({
            repo: z.string(), // e.g., "owner/repo"
            branch: z.string().default('main').optional(),
          })
          .optional(),
      })
      .optional(),
  }),
});

const blogs = defineCollection({
  loader: glob({ base: './src/content/blogs', pattern: '*.mdx' }),
  schema: z.object({
    id: z.string(),
    title: localizedString,
    summary: localizedString,
    description: localizedString.optional(),
    tags: z.array(z.string()).default([]),
    categories: z.array(z.string()).default([]).optional(),
    links: z.array(linkSchema).default([]),
    media: mediaSchema,
    dates: datesSchema,
    featured: z.boolean().default(false).optional(),
    priority: z.number().int().nonnegative().optional(),
    visibility: z.enum(['public', 'private']).default('public'),
  }),
});

/** Lightweight taxonomy entries for tag/category landing pages. */
const tags = defineCollection({
  loader: glob({ base: './src/content/tags', pattern: '*.json' }),
  schema: z.object({
    id: z.string(),
    label: z.string(),
    description: z.string().optional(),
  }),
});

// Translated article bodies share the project's metadata and stable URL slug.
const projectTranslations = defineCollection({
  loader: glob({ base: './src/content/projectTranslations', pattern: '*.mdx' }),
  schema: z.object({
    project: z.string(),
    locale: z.enum(['en']),
  }),
});

/** Exported to Astro so `getCollection()` can hydrate the strongly-typed data. */
export const collections = { projects, projectTranslations, blogs, tags };
