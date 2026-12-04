import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    year: z.string(),
    category: z.string(),
    role: z.string(),
    summary: z.string(),
    seoDescription: z.string().optional(),
    stack: z.array(z.string()),
    repoUrl: z.string().optional(),
    liveUrl: z.string().optional(),
    featured: z.boolean().default(false),
    published: z.boolean().default(true),
    order: z.number().default(99),
  }),
});

export const collections = { projects };
