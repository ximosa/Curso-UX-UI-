import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const lecciones = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lecciones' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    moduleSlug: z.string(),
    order: z.number().int().positive(),
    duration: z.string(),
    level: z.enum(['Principiante', 'Intermedio', 'Avanzado']),
    summary: z.string(),
    exercise: z.object({
      title: z.string(),
      objective: z.string(),
      steps: z.array(z.string()).min(2),
      hint: z.string(),
    }),
    interactiveLab: z
      .enum([
        'none',
        'before-after-ux',
        'before-after-form',
        'before-after-cta',
        'hierarchy-demo',
        'navigation-demo',
        'user-flow',
        'wireframe-lab',
        'design-token-lab',
        'contrast-lab',
        'responsive-preview',
      ])
      .default('none'),
    references: z
      .array(
        z.object({
          label: z.string(),
          url: z.string().url(),
        })
      )
      .optional(),
  }),
});

export const collections = { lecciones };
