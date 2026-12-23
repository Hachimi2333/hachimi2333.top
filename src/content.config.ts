// Copyright (c) 2026 Hachimi2333
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    title_en: z.string().optional(),
    published: z.coerce.date(),
    description: z
      .string()
      .nullable()
      .optional()
      .transform((v) => v ?? ''),
    image: z.string().nullable().optional(),
    category: z
      .string()
      .nullable()
      .optional()
      .transform((v) => v ?? ''),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
