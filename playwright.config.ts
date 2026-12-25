import { defineConfig, devices } from '@playwright/test';

// Not the dev server's port, which would serve the real content.
const port = 4322;

export default defineConfig({
	forbidOnly: Boolean(process.env.CI),
	projects: [
		{ name: 'desktop', use: devices['Desktop Chrome'] },
		{ name: 'phone', use: devices['Pixel 7'] },
		{ name: 'safari', use: devices['iPhone 15'] },
	],
	reporter: process.env.CI ? 'github' : 'list',
	testDir: 'tests',
	use: {
		baseURL: `http://localhost:${port.toString()}`,
		trace: process.env.CI ? 'retain-on-failure' : 'off',
	},
	webServer: {
		// --ignore-lock keeps the server in the foreground when a coding agent runs it.
		command: `astro build --config tests/astro.config.ts && astro preview --config tests/astro.config.ts --ignore-lock --port ${port.toString()}`,
		reuseExistingServer: false,
		url: `http://localhost:${port.toString()}/`,
	},
});
