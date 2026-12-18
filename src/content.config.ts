import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Each pillar becomes a section on the homepage today, and can become its own
// page (/physio, /pilates, ...) later without moving any copy.
const pillars = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pillars' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      navLabel: z.string(),
      phase: z.string(),
      order: z.number(),
      summary: z.string(),
      image: image(),
      imageAlt: z.string().default(''),
    }),
});

const locations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/locations' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      status: z.enum(['open', 'coming-soon']),
      order: z.number(),
      address: z.string().optional(),
      hours: z.string().optional(),
      blurb: z.string().optional(),
      image: image(),
      imageAlt: z.string().default(''),
    }),
});

const team = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/team' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      order: z.number(),
      photo: image(),
    }),
});

export const collections = { pillars, locations, team };
