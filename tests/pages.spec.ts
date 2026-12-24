import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = ['/', '/missing/'];

for (const path of pages) {
	for (const colorScheme of ['light', 'dark'] as const) {
		test(`${path} has no accessibility violations in ${colorScheme}`, async ({
			page,
		}) => {
			await page.emulateMedia({ colorScheme });
			await page.goto(path);
			const { violations } = await new AxeBuilder({ page }).analyze();
			expect(violations).toEqual([]);
		});
	}
}

test('data-theme overrides the system theme', async ({ page }) => {
	const background = () =>
		page.evaluate(() => getComputedStyle(document.body).backgroundColor);

	await page.emulateMedia({ colorScheme: 'dark' });
	await page.goto('/');
	const dark = await background();
	await page.locator('html').evaluate((root) => {
		root.dataset.theme = 'light';
	});
	const light = await background();
	expect(light).not.toBe(dark);

	await page.emulateMedia({ colorScheme: 'light' });
	expect(await background()).toBe(light);
	await page.locator('html').evaluate((root) => {
		root.dataset.theme = 'dark';
	});
	expect(await background()).toBe(dark);
});

test('unknown addresses get the 404 page', async ({ page }) => {
	const response = await page.goto('/missing/');
	expect(response?.status()).toBe(404);
	await expect(
		page.getByRole('heading', { name: 'Page not found' }),
	).toBeVisible();
});
