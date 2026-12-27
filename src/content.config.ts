import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    topic: z.enum(['Risk', 'Charts', 'Investing']),
    areas: z.array(z.enum(['long-term', 'swing-trading'])),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { writing };
