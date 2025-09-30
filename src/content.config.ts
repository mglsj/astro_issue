import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const md = defineCollection({
	loader: glob({ base: 'content/md', pattern: '**/*.md' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			cover: image().optional(),
		}),
});

const json = defineCollection({
	loader: glob({ base: 'content/json', pattern: '**/*.json' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			cover: image().optional(),
		}),
});

export const collections = { md, json };
