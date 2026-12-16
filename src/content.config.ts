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

/** One file per service with its own page. The Markdown body is "What to expect at your visit". */
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      heroImage: image(),
      heroAlt: z.string(),
      heroFocus: z.string().optional(),
      duration: z.string(),
      idealFor: z.array(z.string()),
      faq: z.array(z.object({ q: z.string(), a: z.string() })),
      order: z.number(),
      seoTitle: z.string(),
      seoDescription: z.string(),
    }),
});

/** The people on the team, shown on /about in `order`. */
const team = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/team' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      photo: image(),
      photoAlt: z.string(),
      photoFocus: z.string().optional(),
      bio: z.string(),
      order: z.number(),
    }),
});

/** Blog posts. The file name becomes the URL: /blog/<file-name>. */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      author: z.string(),
      cover: image(),
      coverAlt: z.string(),
      coverFocus: z.string().optional(),
      tags: z.array(z.string()),
      /** Slug of a related service page, e.g. "teeth-whitening". */
      relatedService: z.string().optional(),
    }),
});

export const collections = { testimonials, services, team, blog };
