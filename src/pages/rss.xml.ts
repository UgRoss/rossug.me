import type { APIRoute } from 'astro';

import { site } from '@/config';
import { getPosts } from '@/utils/collections';
import { feed } from '@/utils/feed';

export const GET: APIRoute = async () =>
	feed({
		description: site.tagline,
		entries: await getPosts(),
		title: site.name,
	});
