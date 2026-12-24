import { defineConfig, devices } from '@playwright/test';

const port = 4321;

// Runs against the built site, so run `pnpm build` first.
export default defineConfig({
	forbidOnly: Boolean(process.env.CI),
	projects: [
		{ name: 'desktop', use: devices['Desktop Chrome'] },
		{ name: 'phone', use: devices['Pixel 7'] },
	],
	reporter: process.env.CI ? 'github' : 'list',
	testDir: 'tests',
	use: { baseURL: `http://localhost:${port.toString()}` },
	webServer: {
		// --ignore-lock keeps the server in the foreground when a coding agent runs it.
		command: `pnpm exec astro preview --ignore-lock --port ${port.toString()}`,
		reuseExistingServer: !process.env.CI,
		url: `http://localhost:${port.toString()}/`,
	},
});
