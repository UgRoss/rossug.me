import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

import { site } from './src/config';
import { codeBlock } from './src/utils/code-block';
import { markdownProcessor } from './src/utils/markdown';

// remote: false reads the installed @fontsource packages instead of a CDN.
const provider = fontProviders.npm({ remote: false });

export default defineConfig({
	fonts: [
		{
			cssVariable: '--font-sans',
			fallbacks: ['system-ui', 'sans-serif'],
			name: 'IBM Plex Sans',
			provider,
			styles: ['normal'],
			subsets: ['latin', 'cyrillic'],
			weights: [400, 500, 600],
		},
		{
			cssVariable: '--font-sans',
			name: 'IBM Plex Sans',
			provider,
			styles: ['italic'],
			subsets: ['latin'],
			weights: [400],
		},
		{
			cssVariable: '--font-mono',
			fallbacks: ['ui-monospace', 'monospace'],
			name: 'IBM Plex Mono',
			provider,
			styles: ['normal'],
			subsets: ['latin', 'cyrillic'],
			weights: [400, 500, 600],
		},
	],
	// Markdown images get a srcset too.
	image: { layout: 'constrained' },
	integrations: [mdx(), sitemap()],
	markdown: {
		processor: markdownProcessor,
		shikiConfig: { theme: 'css-variables', transformers: [codeBlock] },
	},
	// Only the site's own scripts run. Astro adds a hash for each inline one.
	security: {
		csp: {
			directives: [
				"default-src 'none'",
				"base-uri 'none'",
				"connect-src 'self'",
				"font-src 'self'",
				"form-action 'none'",
				"img-src 'self' data:",
			],
			// Shiki colours code through style attributes.
			styleDirective: {
				resources: [
					"'self'",
					{ kind: 'attribute', resource: "'unsafe-inline'" },
				],
			},
		},
	},
	site: site.url,
	trailingSlash: 'always',
});
