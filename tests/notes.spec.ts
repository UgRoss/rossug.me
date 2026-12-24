import { expect, type Page, test } from '@playwright/test';

const rows = (page: Page) => page.locator('[data-row]:visible');
const field = (page: Page) => page.getByLabel('Search notes');

test('picking a tag filters the list and the URL', async ({ page }) => {
	await page.goto('/notes/');
	const total = await rows(page).count();
	await page.getByRole('button', { exact: true, name: 'git' }).click();
	await expect(page).toHaveURL('/notes/?tag=git');
	const shown = await rows(page).count();
	expect(shown).toBeGreaterThan(0);
	expect(shown).toBeLessThan(total);
	await expect(rows(page).locator('.tag')).toHaveText(
		Array.from({ length: shown }, () => 'git'),
	);
	await expect(page.getByRole('status')).toHaveText(
		`${shown.toString()} notes shown`,
	);

	await page.getByRole('button', { name: 'Remove tag filter' }).click();
	await expect(rows(page)).toHaveCount(total);
	await expect(field(page)).toBeFocused();
	await expect(page).toHaveURL('/notes/');
});

test('Backspace in an empty field removes the tag', async ({ page }) => {
	await page.goto('/notes/?tag=git&q=x');
	const token = page.getByRole('button', { name: 'Remove tag filter' });
	await field(page).press('End');
	await field(page).press('Backspace');
	await expect(field(page)).toHaveValue('');
	await expect(token).toBeVisible();
	await field(page).press('Backspace');
	await expect(token).toBeHidden();
});

test('a shared link opens already filtered', async ({ page }) => {
	await page.goto('/notes/?tag=git&q=switch');
	await expect(field(page)).toHaveValue('switch');
	await expect(rows(page)).toHaveCount(1);
	await expect(
		page.getByRole('button', { exact: true, name: 'git' }),
	).toHaveAttribute('aria-pressed', 'true');
});

test('a search without results says so', async ({ page }) => {
	await page.goto('/notes/');
	await field(page).fill('zzzz');
	await expect(rows(page)).toHaveCount(0);
	await expect(page.getByText('no notes match')).toBeVisible();
	await expect(page.getByRole('status')).toHaveText('0 notes shown');
});

test('a note opens and links back', async ({ page }) => {
	await page.goto('/notes/');
	await rows(page).first().click();
	await expect(page.locator('.meta .tag')).toHaveCount(1);
	await page.getByRole('link', { name: 'Back to Notes' }).click();
	await expect(page).toHaveURL('/notes/');
});

test.describe('without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	test('the notes are listed and the search is hidden', async ({ page }) => {
		await page.goto('/notes/');
		expect(await rows(page).count()).toBeGreaterThan(0);
		await expect(field(page)).toBeHidden();
	});
});
