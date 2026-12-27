import { describe, expect, it } from 'vitest';

import { type Book, byYear, onShelf } from '@/utils/books';

const book = (title: string, year: number): Book => ({
	author: 'Someone',
	category: 'crime',
	title,
	year,
});

const books = [
	book('e', 2026),
	book('d', 2026),
	book('c', 2024),
	book('b', 2023),
	book('a', 2023),
];

describe('onShelf()', () => {
	it('takes the four newest books', () => {
		expect(onShelf(books).map(({ title }) => title)).toEqual([
			'e',
			'd',
			'c',
			'b',
		]);
	});
});

describe('byYear()', () => {
	it('groups the books and keeps their order', () => {
		expect(
			byYear(books).map(({ books, year }) => [
				year,
				books.map(({ title }) => title),
			]),
		).toEqual([
			[2026, ['e', 'd']],
			[2024, ['c']],
			[2023, ['b', 'a']],
		]);
	});
});
