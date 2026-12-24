import { describe, expect, it } from 'vitest';

import { matches, readFilter, writeFilter } from '../notes-filter';

describe('matches', () => {
	const note = { tag: 'css', title: 'Safari supports :has() everywhere' };

	it.each([
		[{ query: '', tag: null }, true],
		[{ query: '  HAS ', tag: null }, true],
		[{ query: 'has', tag: 'css' }, true],
		[{ query: 'css', tag: null }, true],
		[{ query: '', tag: 'git' }, false],
		[{ query: 'grid', tag: 'css' }, false],
	])('%o is %s', (filter, expected) => {
		expect(matches(note, filter)).toBe(expected);
	});
});

describe('the URL', () => {
	it('is read, ignoring tags that do not exist', () => {
		expect(readFilter('?tag=css&q=has', ['css'])).toEqual({
			query: 'has',
			tag: 'css',
		});
		expect(readFilter('?tag=nope', ['css'])).toEqual({ query: '', tag: null });
	});

	it('is written without empty parameters and keeps unrelated ones', () => {
		expect(writeFilter('?ref=x&q=old', { query: '', tag: 'css' })).toBe(
			'?ref=x&tag=css',
		);
		expect(writeFilter('?tag=css', { query: ' ', tag: null })).toBe('');
	});
});
