import { getCollection } from 'astro:content';

import { draftsVisible, publish } from './publishing';

// Cloudflare sets WORKERS_CI_BRANCH in its builds.
export const showDrafts = draftsVisible(
	import.meta.env.DEV,
	process.env.WORKERS_CI_BRANCH,
);

export const getPosts = async () =>
	publish(await getCollection('posts'), showDrafts);

export const getNotes = async () =>
	publish(await getCollection('notes'), showDrafts);
