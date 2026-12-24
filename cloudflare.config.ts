import { defineConfig } from 'cf/config';

// Static assets only, so there is no entrypoint. See docs/stack.md.
export default defineConfig({
	worker: {
		assets: {
			htmlHandling: 'force-trailing-slash',
			notFoundHandling: '404-page',
		},
		compatibilityDate: '2026-12-01',
		name: 'rossug-me',
	},
});
