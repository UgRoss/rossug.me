import { expect, it } from 'vitest';

import { formatMonth, isoMonth } from '@/utils/date';

// Frontmatter dates are midnight UTC, so west of Greenwich the 1st must not slip a month.
const firstOfMonth = new Date('2026-08-01');

it('formats the month and year', () => {
	expect(formatMonth(firstOfMonth)).toBe('Aug 2026');
});

it('formats the machine-readable month', () => {
	expect(isoMonth(firstOfMonth)).toBe('2026-08');
});
