import { getCollection } from 'astro:content';

import { publish } from './publishing';

// Drafts render in `astro dev` only.
const showDrafts = import.meta.env.DEV;

export const getPosts = async () =>
	publish(await getCollection('posts'), showDrafts);

export const getNotes = async () =>
	publish(await getCollection('notes'), showDrafts);
