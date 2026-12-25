import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from 'astro';

import { site } from '@/config';
import { renderCard } from '@/utils/card';
import { getNotes, getPosts } from '@/utils/collections';
import { plainTitle } from '@/utils/title';

const host = new URL(site.url).host;

export const getStaticPaths = (async () => {
	const entries = [...(await getPosts()), ...(await getNotes())];
	return [
		{
			params: { path: 'site' },
			props: { kicker: host, subtitle: site.tagline, title: site.name },
		},
		...entries.map(({ collection, data, id }) => ({
			params: { path: `${collection}/${id}` },
			props: {
				kicker: `${host}/${collection}`,
				subtitle: site.name,
				title: plainTitle(data.title),
			},
		})),
	];
}) satisfies GetStaticPaths;

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = async ({ props }) =>
	new Response(new Uint8Array(await renderCard(props)), {
		headers: { 'Content-Type': 'image/png' },
	});
