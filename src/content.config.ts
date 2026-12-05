import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.string() });

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    short: z.string().optional(), // compact name for skill cross-links
    order: z.number(), // lower = earlier on the homepage
    featured: z.boolean().default(false),
    kind: z.string(), // e.g. "Computer vision · macOS"
    summary: z.string(),
    problem: z.string(),
    role: z.string(),
    team: z.string(),
    approach: z.string(),
    stack: z.array(z.string()),
    chip: z.string(), // short label shown on the detection-box tag
    result: z.string().optional(),
    links: z.array(link).default([]),
    imageAlt: z.string().optional(), // alt text for public/images/projects/<id>.jpg
    video: z.string().optional(), // silent demo clip; a .jpg with the same name is its cover frame
    gallery: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    phoneGallery: z.boolean().default(false), // portrait phone screenshots: narrower grid
  }),
});

export const collections = { projects };
