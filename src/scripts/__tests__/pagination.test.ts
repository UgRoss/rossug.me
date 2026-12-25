import { describe, expect, it } from 'vitest';

import { pageOf, readPage, writePage } from '@/scripts/pagination';

describe('pageOf', () => {
	it.each([
		[18, 1, { end: 15, page: 1, pages: 2, start: 0 }],
		[18, 2, { end: 30, page: 2, pages: 2, start: 15 }],
		[15, 1, { end: 15, page: 1, pages: 1, start: 0 }],
		[0, 1, { end: 15, page: 1, pages: 1, start: 0 }],
		// Past the end, as when a shared link outlives its filter.
		[18, 99, { end: 30, page: 2, pages: 2, start: 15 }],
	])('%i items, page %i', (total, page, expected) => {
		expect(pageOf(total, 15, page)).toEqual(expected);
	});
});

describe('the URL', () => {
	it.each([
		['', 1],
		['?page=2', 2],
		['?page=0', 1],
		['?page=-3', 1],
		['?page=1.5', 1],
		['?page=two', 1],
	])('%s is page %i', (search, page) => {
		expect(readPage(search)).toBe(page);
	});

	it('leaves the first page out and keeps other parameters', () => {
		expect(writePage('?tag=css', 2)).toBe('?tag=css&page=2');
		expect(writePage('?tag=css&page=2', 1)).toBe('?tag=css');
		expect(writePage('?page=2', 1)).toBe('');
	});
});
