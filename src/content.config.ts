import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project and language: src/content/projects/<lang>/<slug>.md
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    kind: z.string(),
    status: z.enum(['live', 'prototype', 'ongoing', 'done']),
    year: z.number(),
    role: z.string(),
    team: z.string().optional(),
    stack: z.array(z.string()),
    links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imageFit: z.enum(['cover', 'contain']).default('cover'),
    imagePosition: z.string().default('left top'),
    // TODO entries are kept out of the build until the facts are confirmed
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
