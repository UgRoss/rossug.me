import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

import { entryDate, tag, text } from './utils/schema';

// The browser tests build with their own content. See tests/astro.config.ts.
const root = process.env.CONTENT_DIR ?? './content';

const posts = defineCollection({
	loader: glob({ base: `${root}/posts`, pattern: '**/[^_]*.{md,mdx}' }),
	schema: ({ image }) =>
		z.strictObject({
			date: entryDate,
			description: text,
			draft: z.boolean().default(false),
			image: image().optional(),
			tags: z.array(tag).default([]),
			title: text,
		}),
});

const notes = defineCollection({
	loader: glob({ base: `${root}/notes`, pattern: '**/[^_]*.{md,mdx}' }),
	schema: z.strictObject({
		date: entryDate,
		description: text.optional(),
		draft: z.boolean().default(false),
		tag,
		title: text,
	}),
});

export const collections = { notes, posts };
