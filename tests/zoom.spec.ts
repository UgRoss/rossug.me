import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

const post = '/posts/newest/';
const thumbnail = (page: Page) =>
	page.getByRole('link', { name: 'Enlarge image: Six colour swatches' });
const dialog = (page: Page) => page.getByRole('dialog');

test('an image in a post opens large and closes again', async ({ page }) => {
	await page.goto(post);
	const link = thumbnail(page);
	await link.click();
	const large = dialog(page).getByRole('img', { name: 'Six colour swatches' });
	await expect(large).toBeVisible();
	await expect(large).toHaveAttribute(
		'src',
		new RegExp(`${(await link.getAttribute('href')) ?? ''}$`),
	);
	await expect(page).toHaveURL(post);
	const box = await large.boundingBox();
	const { height = 0, width = 0 } = page.viewportSize() ?? {};
	expect(box?.x).toBeGreaterThanOrEqual(0);
	expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(width);
	expect((box?.y ?? 0) + (box?.height ?? 0)).toBeLessThanOrEqual(height);

	await large.click();
	await expect(dialog(page)).toHaveCount(0);
});

test('an image opens at its full size before the large file is there', async ({
	page,
}) => {
	await page.goto(post);
	const href = (await thumbnail(page).getAttribute('href')) ?? '';
	const held: (() => void)[] = [];
	await page.route(`**${href}`, async (route) => {
		await new Promise<void>((resolve) => held.push(resolve));
		await route.continue();
	});
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await thumbnail(page).click();
	const large = dialog(page).getByRole('img');
	const before = await large.boundingBox();
	await expect.poll(() => held.length).toBeGreaterThan(0);
	for (const release of held) release();
	await expect(large).toHaveAttribute('src', new RegExp(`${href}$`));
	expect(await large.boundingBox()).toEqual(before);
});

test('the keyboard opens and closes an image', async ({ page }) => {
	await page.goto(post);
	await thumbnail(page).focus();
	await page.keyboard.press('Enter');
	await expect(
		dialog(page).getByRole('button', { name: 'close' }),
	).toBeFocused();
	await page.keyboard.press('Escape');
	await expect(dialog(page)).toHaveCount(0);
	await expect(thumbnail(page)).toBeFocused();

	// The names are handed back, so it works again.
	await page.keyboard.press('Enter');
	await expect(dialog(page)).toBeVisible();
	await page.keyboard.press('Enter');
	await expect(dialog(page)).toHaveCount(0);
});

test('an open image has no accessibility violations', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto(post);
	await thumbnail(page).click();
	await expect(dialog(page)).toBeVisible();
	const { violations } = await new AxeBuilder({ page }).analyze();
	expect(violations).toEqual([]);
});

test('an image that is a link already keeps its own link', async ({ page }) => {
	await page.goto('/posts/oldest/');
	const link = page.locator('.prose a[href="https://example.com/"]');
	await expect(
		link.getByRole('img', { name: 'Linked swatches' }),
	).toBeVisible();
	await expect(page.locator('a.zoom')).toHaveCount(0);
});

test.describe('without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	test('the image leads to its large version', async ({ page, request }) => {
		await page.goto(post);
		const href = await thumbnail(page).getAttribute('href');
		const response = await request.get(href ?? '');
		expect(response.headers()['content-type']).toMatch(/^image\//);
	});
});
