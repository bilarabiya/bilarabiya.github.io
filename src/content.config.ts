import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories } from './categories';

const ids = categories.map((c) => c.id) as [string, ...string[]];

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.union([
      z.object({
        kind: z.literal('project'),
        name: z.string(),
        line: z.string(),
        problem: z.string(),
        category: z.enum(ids),
        order: z.number(),
        published: z.coerce.date(),
        repo: z.url(),
        license: z.string(),
        works: z.string(),
        basis: z.string().optional(),
        research: z.array(z.string()).default([]),
        clip: z.string(),
        online: z.string().optional(),
        alt: z.string(),
      }),
      z.object({
        kind: z.literal('part'),
        name: z.string(),
        line: z.string(),
        order: z.number(),
      }),
    ]),
});

const english = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/english' }),
  schema: z.object({
    name: z.string().optional(),
    line: z.string(),
    works: z.string().optional(),
    basis: z.string().optional(),
    license: z.string().optional(),
    alt: z.string().optional(),
    title: z.string(),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    line: z.string(),
    order: z.number(),
    date: z.coerce.date(),
    projects: z.array(z.string()),
  }),
});

export const collections = { projects, english, research };
