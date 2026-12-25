import { getCollection } from 'astro:content';

import { draftsVisible, publish } from './publishing';

// Cloudflare sets WORKERS_CI_BRANCH in its builds.
export const showDrafts = draftsVisible(
	import.meta.env.DEV,
	process.env.WORKERS_CI_BRANCH,
);

export const getPosts = async () => {
	const posts = await getCollection('posts');
	// Astro only swaps in our own components, such as ProseImage, in MDX.
	const plain = posts.find(({ filePath }) => filePath?.endsWith('.md'));
	if (plain?.filePath) {
		throw new Error(
			`Rename ${plain.filePath} to .mdx, or its images won't zoom`,
		);
	}
	return publish(posts, showDrafts);
};

export const getNotes = async () =>
	publish(await getCollection('notes'), showDrafts);
