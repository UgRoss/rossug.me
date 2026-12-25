import type { APIRoute } from 'astro';

import { site } from '@/config';
import { getNotes } from '@/utils/collections';
import { feed } from '@/utils/feed';

export const GET: APIRoute = async () =>
	feed({
		description: 'Small things learned day to day.',
		entries: await getNotes(),
		title: `Notes by ${site.name}`,
	});
