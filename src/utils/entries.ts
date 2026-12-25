import type { CollectionEntry } from 'astro:content';

type Entry = CollectionEntry<'notes'> | CollectionEntry<'posts'>;

export const entryHref = ({
	collection,
	id,
}: Pick<Entry, 'collection' | 'id'>) => `/${collection}/${id}/`;

/** A link to an entry, for the newer and older ones under a page. */
export const entryLink = (entry: Entry) => ({
	href: entryHref(entry),
	title: entry.data.title,
});

/** A row in PostList. */
export const postRow = (post: CollectionEntry<'posts'>) => ({
	...entryLink(post),
	aside: post.data.date,
	draft: post.data.draft,
});

/** A row in NoteList. */
export const noteRow = (note: CollectionEntry<'notes'>) => ({
	...entryLink(note),
	date: note.data.date,
	draft: note.data.draft,
	tag: note.data.tag,
});
