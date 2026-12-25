import { describe, expect, it } from 'vitest';

import { draftsVisible, neighbours, publish } from '@/utils/publishing';

const entry = (id: string, date: string, draft = false) => ({
	data: { date: new Date(date), draft },
	id,
});

describe('publish', () => {
	const entries = [
		entry('old', '2026-01-01'),
		entry('draft', '2026-02-01', true),
		entry('new', '2026-03-01'),
	];
	const ids = (showDrafts: boolean) =>
		publish(entries, showDrafts).map(({ id }) => id);

	it('sorts newest first and leaves drafts out', () => {
		expect(ids(false)).toEqual(['new', 'old']);
	});

	it('keeps drafts when asked to', () => {
		expect(ids(true)).toEqual(['new', 'draft', 'old']);
	});

	it('orders entries from the same day by id, so builds are stable', () => {
		const sameDay = [entry('b', '2026-01-01'), entry('a', '2026-01-01')];
		expect(publish(sameDay, false).map(({ id }) => id)).toEqual(['a', 'b']);
	});
});

it.each([
	[true, undefined, true],
	[false, undefined, false],
	[false, 'main', false],
	[false, 'some-branch', true],
])('draftsVisible(%s, %s) is %s', (dev, branch, expected) => {
	expect(draftsVisible(dev, branch)).toBe(expected);
});

describe('neighbours', () => {
	const list = ['new', 'middle', 'old'];

	it('finds the newer and older entry', () => {
		expect(neighbours(list, 1)).toEqual({ newer: 'new', older: 'old' });
	});

	it('leaves out what does not exist', () => {
		expect(neighbours(list, 0)).toEqual({ newer: undefined, older: 'middle' });
		expect(neighbours(list, 2)).toEqual({ newer: 'middle', older: undefined });
	});
});
