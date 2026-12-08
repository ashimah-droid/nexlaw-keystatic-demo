import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
    loader: glob({ pattern: '**/*.mdoc', base: './src/content/posts' }),
    schema: z.object({
        title: z.string(),
        summary: z.string().optional().default(''),
        featuredImage: z.string().optional().default(''),
        featuredImageAlt: z.string().optional().default(''),
        metaTitle: z.string().optional().default(''),
        metaDescription: z.string().optional().default(''),
        ogImage: z.string().optional().default(''),
        status: z.enum(['draft', 'review', 'published']).default('published'),
    }),
});

export const collections = { posts };