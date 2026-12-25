import { z } from 'astro/zod';

/**
 * A full date. YAML turns `2026-09-01` into a Date itself; anything looser
 * arrives as a string, and parsing that would depend on the time zone.
 */
export const entryDate = z.union(
	[z.date(), z.iso.date().transform((value) => new Date(value))],
	{ error: 'Write the date as YYYY-MM-DD' },
);

export const tag = z.string().regex(/^[a-z0-9-]+$/, 'Tags are lowercase');

export const text = z.string().trim().min(1, 'Cannot be empty');
