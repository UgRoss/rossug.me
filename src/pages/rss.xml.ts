import type { APIRoute } from 'astro';

import rss from '@astrojs/rss';

import { getPosts } from '@/utils/collections';
import { plainTitle } from '@/utils/title';

export const GET: APIRoute = async ({ site }) => {
	const posts = await getPosts();
	return rss({
		customData: '<language>en</language>',
		description: 'Posts on frontend, and life off-screen.',
		items: posts.map(({ data, id }) => ({
			categories: data.tags,
			description: data.description,
			link: `/posts/${id}/`,
			pubDate: data.date,
			title: plainTitle(data.title),
		})),
		site: site ?? '',
		title: 'Ross Ugryniuk',
	});
};
