import { describe, expect, it } from 'vitest';

import { entryDate, text } from '@/utils/schema';

describe('entryDate', () => {
	it.each([new Date('2026-09-01'), '2026-09-01'])('accepts %s', (value) => {
		expect(entryDate.parse(value)).toEqual(new Date('2026-09-01T00:00:00Z'));
	});

	it.each([null, undefined, '', '2026-8-1', 'yesterday', 20260901])(
		'refuses %s',
		(value) => {
			expect(entryDate.safeParse(value).success).toBe(false);
		},
	);
});

describe('text', () => {
	it.each(['', '  ', null])('refuses %j', (value) => {
		expect(text.safeParse(value).success).toBe(false);
	});
});
