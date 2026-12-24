import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = ['/', '/missing/'];

for (const path of pages) {
	for (const theme of ['light', 'dark']) {
		test(`${path} has no accessibility violations in ${theme}`, async ({
			page,
		}) => {
			await page.goto(path);
			await page.locator('html').evaluate((root, value) => {
				root.dataset.theme = value;
			}, theme);
			const { violations } = await new AxeBuilder({ page }).analyze();
			expect(violations).toEqual([]);
		});
	}
}

test('unknown addresses get the 404 page', async ({ page }) => {
	const response = await page.goto('/missing/');
	expect(response?.status()).toBe(404);
	await expect(
		page.getByRole('heading', { name: 'Page not found' }),
	).toBeVisible();
});
