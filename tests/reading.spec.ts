import { expect, test } from '@playwright/test';

test('the shelf holds the four newest books of the list', async ({ page }) => {
	await page.goto('/reading/');
	const shelf = page.locator('.shelf cite');
	await expect(shelf).toHaveCount(4);
	const listed = await page.locator('.books cite').allTextContents();
	expect(await shelf.allTextContents()).toEqual(listed.slice(0, 4));
	// The list says the same, so only the list is read out.
	await expect(page.locator('.shelf')).toHaveAttribute('aria-hidden', 'true');
});

test('the books are grouped by year, newest first', async ({ page }) => {
	await page.goto('/reading/');
	const years = (
		await page.getByRole('heading', { level: 2 }).allTextContents()
	).map(Number);
	expect(years.length).toBeGreaterThan(1);
	expect(years).toEqual(years.toSorted((a, b) => b - a));
	const book = page.getByRole('listitem').first();
	await expect(book.locator('cite')).not.toBeEmpty();
	await expect(book.locator('.tag')).not.toBeEmpty();
	await expect(book).toContainText(/rated [1-5]\/5/);
});

test('phones leave the author off the shelf', async ({ page }) => {
	await page.goto('/reading/');
	await page.setViewportSize({ height: 800, width: 1000 });
	const author = page.locator('.shelf .author').first();
	await expect(author).toBeVisible();
	await page.setViewportSize({ height: 800, width: 390 });
	await expect(author).toBeHidden();
});
