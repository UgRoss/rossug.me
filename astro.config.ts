import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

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
			cssVariable: '--font-mono',
			fallbacks: ['ui-monospace', 'monospace'],
			name: 'IBM Plex Mono',
			provider,
			styles: ['normal'],
			subsets: ['latin'],
			weights: [400, 600],
		},
	],
	integrations: [mdx(), sitemap()],
	site: 'https://rossug.me',
	trailingSlash: 'always',
});
