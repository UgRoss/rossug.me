import config from '../astro.config';

// Builds the site with the sample content in tests/content, so the browser
// tests don't depend on what is published.
process.env.CONTENT_DIR = './tests/content';

export default {
	...config,
	cacheDir: './node_modules/.astro-e2e',
	outDir: './.e2e',
};
