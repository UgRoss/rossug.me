import rss from '@astrojs/rss';

import { site } from '@/config';

import type { getNotes, getPosts } from './collections';

import { entryHref } from './entries';
import { plainTitle } from './title';

interface Feed {
	description: string;
	entries: Awaited<ReturnType<typeof getNotes | typeof getPosts>>;
	title: string;
}

export const feed = ({ description, entries, title }: Feed) =>
	rss({
		customData: `<language>${site.language}</language>`,
		description,
		items: entries.map((entry) => ({
			categories:
				entry.collection === 'posts' ? entry.data.tags : [entry.data.tag],
			description: entry.data.description,
			link: entryHref(entry),
			pubDate: entry.data.date,
			title: plainTitle(entry.data.title),
		})),
		site: site.url,
		title,
	});
