import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const localizedSection = z.object({
  heading: z.string(),
  paragraphs: z.array(z.string()).default([]),
  bullets: z.array(z.string()).default([]),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    titleId: z.string(),
    category: z.string(),
    categoryId: z.string(),
    year: z.string(),
    summary: z.string(),
    summaryId: z.string(),
    image: z.string(),
    imageAlt: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    isPlaceholder: z.boolean().default(true),
    status: z.string().default('Placeholder'),
    stack: z.array(z.string()).default([]),
    repoUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    sectionsId: z.array(localizedSection).optional(),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    titleId: z.string(),
    date: z.string(),
    category: z.string(),
    categoryId: z.string(),
    summary: z.string(),
    summaryId: z.string(),
    isPlaceholder: z.boolean().default(true),
    sectionsId: z.array(localizedSection).optional(),
  }),
});

export const collections = { projects, notes };
