import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const topics = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/topics' }),
  schema: z.object({
    titulo: z.string(),
    area: z.enum(['Matemática', 'Física']),
    apelidos: z.array(z.string()).default([]),
    exemplo: z.boolean().default(false),
    salva: z
      .object({
        pdf: z.string().optional(),
        macetes: z.array(z.string()).default([]),
        formulas: z.array(z.string()).default([]),
      })
      .default({ macetes: [], formulas: [] }),
    ensina: z
      .object({
        video: z.string().optional(),
        pdf: z.string().optional(),
        exercicios: z.string().optional(),
      })
      .default({}),
    mascote: z.array(z.string()).default([]),
  }),
});

const faq = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/faq' }),
  schema: z.object({
    pergunta: z.string(),
    ordem: z.number().default(100),
    exemplo: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    titulo: z.string(),
    data: z.coerce.date(),
    exemplo: z.boolean().default(false),
  }),
});

export const collections = { topics, faq, blog };
