export interface NotesFilter {
	query: string;
	tag: null | string;
}

export const matches = (
	note: { tag: string; title: string },
	{ query, tag }: NotesFilter,
) =>
	(tag === null || note.tag === tag) &&
	`${note.title} ${note.tag}`
		.toLowerCase()
		.includes(query.trim().toLowerCase());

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
