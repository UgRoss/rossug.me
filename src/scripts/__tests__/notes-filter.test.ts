import { describe, expect, it } from 'vitest';

import { findNotes, readFilter, writeFilter } from '@/scripts/notes-filter';

describe('findNotes', () => {
	const notes = [
		{ tag: 'git', title: 'Interactive rebase cheat sheet' },
		{ tag: 'cli', title: 'Using fzf for fuzzy history search' },
		{ tag: 'css', title: 'Safari supports :has() everywhere' },
		{ tag: 'git', title: 'Undoing a bad merge' },
	];
	const titles = (query: string, tag: null | string = null) =>
		findNotes(notes, { query, tag }).map(({ title }) => title.split(' ')[0]);

	it.each([
		['', null, ['Interactive', 'Using', 'Safari', 'Undoing']],
		['  HAS ', null, ['Safari']],
		['has', 'css', ['Safari']],
		['has', 'git', []],
		['git', null, ['Interactive', 'Undoing']],
		// Every word has to match, in any order, in the title or the tag.
		['git rebase', null, ['Interactive']],
		['rebase git', null, ['Interactive']],
		['fuzzy fzf', null, ['Using']],
		['git fzf', null, []],
		// No fuzzy matches on scattered letters.
		['iac', null, []],
	])('%j with tag %s finds %j', (query, tag, expected) => {
		expect(titles(query, tag)).toEqual(expected);
	});

	it('puts the best match first', () => {
		const ranked = findNotes(
			[
				{ tag: 'cli', title: 'Regitting' },
				{ tag: 'cli', title: 'git switch' },
			],
			{ query: 'git', tag: null },
		);
		expect(ranked[0]?.title).toBe('git switch');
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
