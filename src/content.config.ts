import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// כל מדריך בבלוג הוא קובץ .md בתיקייה src/content/blog
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    // תשובה קצרה בראש המדריך – החלק שמנועי AI הכי אוהבים לצטט
    tldr: z.string(),
    // קישור לעמוד השירות הרלוונטי (slug מתוך services.ts)
    service: z.string().optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    sources: z.array(z.object({ name: z.string(), url: z.string().url() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
