import { globSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import { onShelf } from '@/utils/books';

import { books } from '../../content/books';

const drawings = new URL('../../content/images/books/', import.meta.url)
	.pathname;

it('the books are listed newest first', () => {
	const years = books.map(({ year }) => year);
	expect(years).toEqual(years.toSorted((a, b) => b - a));
});

// The page works without a drawing, so nothing else would say it is missing.
it.each(onShelf(books))('$title has a drawing for the shelf', (book) => {
	expect(
		book.drawing,
		`"${book.title}" is on the shelf without a drawing. Ask Claude to run /add-book, or follow .claude/skills/add-book/SKILL.md.`,
	).toBeDefined();
});

describe.each(globSync('*.svg', { cwd: drawings }))('%s', (file) => {
	const svg = readFileSync(drawings + file, 'utf8');
	const root = /<svg[^>]*>/.exec(svg)?.[0] ?? '';

	it('is a line drawing in the shared box and stroke', () => {
		expect(root).toContain('viewBox="0 0 32 32"');
		expect(root).toContain('fill="none"');
		expect(root).toContain('stroke="currentColor"');
		expect(root).toContain('stroke-width="1.5"');
	});

	it('leaves colours and sizes to the shelf', () => {
		expect(svg.replace(root, '')).not.toMatch(
			/\b(fill|stroke|style|class|stroke-width)=|<(style|script|image|text)\b/,
		);
	});
});
