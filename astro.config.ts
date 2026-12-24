import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

import { codeBlock } from './src/utils/code-block';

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
			subsets: ['latin'],
			weights: [400, 600],
		},
	],
	// Markdown images get a srcset too.
	image: { layout: 'constrained' },
	integrations: [mdx(), sitemap()],
	markdown: {
		shikiConfig: { theme: 'css-variables', transformers: [codeBlock] },
	},
	site: 'https://rossug.me',
	trailingSlash: 'always',
});
