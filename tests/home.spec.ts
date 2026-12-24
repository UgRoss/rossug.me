import { expect, test } from '@playwright/test';

test('home shows the intro and the newest posts', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1 })).toContainText('hello');
	const posts = page.getByRole('main').locator('[data-row]');
	await expect(posts).toHaveCount(3);
	await expect(posts.first()).toHaveAttribute('href', '/posts/newest/');
});

test('phones show the place without the country', async ({
	isMobile,
	page,
}) => {
	await page.goto('/');
	await expect(page.getByText('Jaipur')).toBeVisible();
	await expect(page.getByText(', India')).toBeVisible({ visible: !isMobile });
});
