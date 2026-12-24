import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The browser tests build with their own content. See tests/astro.config.ts.
const root = process.env.CONTENT_DIR ?? './content';

const tag = z.string().regex(/^[a-z0-9-]+$/, 'Tags are lowercase');

const posts = defineCollection({
	loader: glob({ base: `${root}/posts`, pattern: '**/[^_]*.{md,mdx}' }),
	schema: ({ image }) =>
		z.strictObject({
			date: z.coerce.date(),
			description: z.string(),
			draft: z.boolean().default(false),
			image: image().optional(),
			tags: z.array(tag).default([]),
			title: z.string(),
		}),
});

const notes = defineCollection({
	loader: glob({ base: `${root}/notes`, pattern: '**/[^_]*.{md,mdx}' }),
	schema: z.strictObject({
		date: z.coerce.date(),
		description: z.string().optional(),
		draft: z.boolean().default(false),
		tag,
		title: z.string(),
	}),
});

export const collections = { notes, posts };
