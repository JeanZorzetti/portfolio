import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { categories, type Category } from './data/projects';

// Entry ids are the file path relative to `base`, without extension —
// e.g. `src/content/case-studies/en/sirius-crm.md` -> `en/sirius-crm`.
// The `en/` and `pt/` prefixes are how the routes split by locale.
const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      role: z.string(),
      category: z.enum(Object.keys(categories) as [Category, ...Category[]]),
      stack: z.array(z.string()),
      liveUrl: z.string().url().optional(),
      repoUrl: z.string().url().optional(),
      order: z.number(),
      summary: z.string(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

export const collections = {
  'case-studies': caseStudies,
};
