import { matchSorter, rankings } from 'match-sorter';

export interface NotesFilter {
	query: string;
	tag: null | string;
}

/**
 * The notes that have the tag and every word of the query, best match first.
 * Equal matches keep the order they came in.
 */
export const findNotes = <T extends { tag: string; title: string }>(
	notes: readonly T[],
	{ query, tag }: NotesFilter,
): T[] =>
	query
		.trim()
		.split(/\s+/)
		.filter((word) => word !== '')
		.reduceRight<T[]>(
			(found, word) =>
				matchSorter(found, word, {
					baseSort: (a, b) => a.index - b.index,
					keys: ['title', 'tag'],
					threshold: rankings.CONTAINS,
				}),
			notes.filter((note) => tag === null || note.tag === tag),
		);

/** Reads `?tag=css&q=has`. A tag that no note has is ignored. */
export const readFilter = (
	search: string,
	tags: readonly string[],
): NotesFilter => {
	const params = new URLSearchParams(search);
	const tag = params.get('tag');
	return {
		query: params.get('q') ?? '',
		tag: tag !== null && tags.includes(tag) ? tag : null,
	};
};

/** The query string for a filter, keeping parameters that are not ours. */
export const writeFilter = (search: string, { query, tag }: NotesFilter) => {
	const params = new URLSearchParams(search);
	params.delete('tag');
	params.delete('q');
	if (tag !== null) params.set('tag', tag);
	if (query.trim()) params.set('q', query.trim());
	const result = params.toString();
	return result && `?${result}`;
};
