import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Patient reviews. `fictional: true` shows the "sample reviews" note. */
const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/testimonials' }),
  schema: z.object({
    quote: z.string(),
    name: z.string(),
    detail: z.string(),
    fictional: z.boolean(),
    order: z.number(),
  }),
});

export const collections = { testimonials };
