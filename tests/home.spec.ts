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

test('a photo straightens and lifts under the pointer', async ({
	isMobile,
	page,
}) => {
	test.skip(isMobile, 'Touch screens have no hover.');
	await page.goto('/');
	const photo = page.locator('.photos figure').nth(1);
	await expect(photo).toHaveCSS('rotate', '3deg');
	await photo.hover();
	await expect(photo).toHaveCSS('rotate', '0deg');
	await expect(photo).toHaveCSS('translate', '0px -4px');
	await expect(photo).toHaveCSS('z-index', '1');
});

test('a photo stays up while the pointer rests on its lower edge', async ({
	isMobile,
	page,
}) => {
	test.skip(isMobile, 'Touch screens have no hover.');
	await page.goto('/');
	const photo = page.locator('.photos figure').nth(1);
	const box = await photo.boundingBox();
	if (!box) throw new Error('The photo is not on the page.');
	await page.mouse.move(box.x + box.width / 2, box.y + box.height - 8);
	await expect(photo).toHaveCSS('translate', '0px -4px');
	await page.mouse.move(box.x + box.width / 2 + 1, box.y + box.height - 8);
	await expect(photo).toHaveCSS('rotate', '0deg');
});
