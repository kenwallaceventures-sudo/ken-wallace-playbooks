import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const playbooks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/playbooks' }),
  schema: z.object({
    number: z.number(),
    category: z.enum(['Clipping', 'Websites', 'Automation', 'YouTube', 'Gaming', 'Outreach', 'Systems', 'Products']),
    title: z.string(),
    teaser: z.string(),
    date: z.coerce.date(),
    video: z.string().optional().default(''),
    draft: z.boolean().optional().default(false),
    steps: z.array(z.object({ name: z.string(), detail: z.string() })).default([]),
  }),
});

export const collections = { playbooks };
