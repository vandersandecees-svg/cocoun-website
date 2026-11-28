import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const page = z.object({
  title: z.string(),
  menu: z.string(),
  description: z.string(),
  intro: z.string(),
  image: z.string().optional(),
  order: z.number().default(99),
});

export const collections = {
  themas: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/themas' }), schema: page }),
  aanbod: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/aanbod' }), schema: page }),
  spreken: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/spreken' }), schema: page }),
  blog: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/blog' }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      image: z.string().optional(),
      date: z.coerce.date().optional(),
      order: z.number().default(99),
    }),
  }),
};
