import { expect, type Page, test } from '@playwright/test';

const rows = (page: Page) => page.locator('[data-tag]:visible');
const field = (page: Page) => page.getByLabel('Search notes');

test('picking a tag filters the list and the URL', async ({ page }) => {
	await page.goto('/notes/');
	const total = await rows(page).count();
	await page.getByRole('button', { exact: true, name: 'css' }).click();
	await expect(page).toHaveURL('/notes/?tag=css');
	const shown = await rows(page).count();
	expect(shown).toBeGreaterThan(0);
	expect(shown).toBeLessThan(total);
	await expect(rows(page).locator('.tag')).toHaveText(
		Array.from({ length: shown }, () => 'css'),
	);
	await expect(page.getByRole('status')).toHaveText(
		`${shown.toString()} notes`,
	);

	await page.getByRole('button', { name: /remove filter/ }).click();
	await expect(rows(page)).toHaveCount(total);
	await expect(field(page)).toBeFocused();
	await expect(page).toHaveURL('/notes/');
});

test('Backspace in an empty field removes the tag', async ({ page }) => {
	await page.goto('/notes/?tag=git&q=x');
	const token = page.getByRole('button', { name: /remove filter/ });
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

test('a search matches every word in any order', async ({ page }) => {
	await page.goto('/notes/');
	await field(page).fill('css archived 2');
	await expect(rows(page)).toHaveText([/Archived note 2/]);
});

test('Escape clears the search', async ({ page }) => {
	await page.goto('/notes/?q=switch');
	await field(page).press('Escape');
	await expect(field(page)).toHaveValue('');
	await expect(rows(page)).toHaveCount(15);
	await expect(page).toHaveURL('/notes/');
});

test('a search without results says so', async ({ page }) => {
	await page.goto('/notes/');
	await field(page).fill('zzzz');
	await expect(rows(page)).toHaveCount(0);
	await expect(page.getByText('no notes match')).toBeVisible();
	await expect(page.getByRole('status')).toHaveText('0 notes');
	await page.getByRole('button', { name: 'clear search' }).click();
	await expect(rows(page)).toHaveCount(15);
	await expect(field(page)).toBeFocused();
});

test('notes are split into pages of 15', async ({ page }) => {
	await page.goto('/notes/');
	const pager = page.getByRole('navigation', { name: 'Pages of notes' });
	await expect(rows(page)).toHaveCount(15);
	await expect(page.getByRole('status')).toHaveText('17 notes, page 1 of 2');
	await expect(pager.getByRole('link')).toHaveText(['Next']);
	await expect(pager.getByText('1 / 2')).toBeVisible();

	await pager.getByRole('link', { name: 'Next' }).click();
	await expect(page).toHaveURL('/notes/?page=2');
	await expect(rows(page)).toHaveCount(2);
	await expect(pager.getByRole('link')).toHaveText(['Prev']);

	await pager.getByRole('link', { name: 'Prev' }).click();
	await expect(page).toHaveURL('/notes/');
	await expect(rows(page)).toHaveCount(15);
});

test('a new search starts on the first page', async ({ page }) => {
	await page.goto('/notes/?page=2');
	await field(page).fill('archived');
	await expect(page).toHaveURL('/notes/?q=archived');
	await expect(rows(page)).toHaveCount(14);
	await expect(
		page.getByRole('navigation', { name: 'Pages of notes' }),
	).toBeHidden();
});

test('pages keep the filter', async ({ page }) => {
	await page.goto('/notes/?q=i&page=2');
	await expect(rows(page)).toHaveCount(2);
	await page.getByRole('link', { name: 'Prev' }).click();
	await expect(page).toHaveURL('/notes/?q=i');
	await expect(field(page)).toHaveValue('i');
});

test('a note opens and links back', async ({ page }) => {
	await page.goto('/notes/');
	await rows(page).first().click();
	await expect(page.locator('.meta .tag')).toHaveCount(1);
	await page.getByRole('link', { name: 'Back to Notes' }).click();
	await expect(page).toHaveURL('/notes/');
});

test('the link back keeps the filter and the page', async ({ page }) => {
	for (const list of ['/notes/?tag=git', '/notes/?page=2']) {
		await page.goto(list);
		await rows(page).first().click();
		await page.getByRole('link', { name: 'Back to Notes' }).click();
		await expect(page).toHaveURL(list);
	}
});

test('the link back follows a list that Back restored', async ({ page }) => {
	await page.goto('/notes/?tag=git');
	await page.evaluate(() => {
		sessionStorage.setItem('list:/notes/', '');
		// Playwright turns the back/forward cache off, so act it out.
		window.dispatchEvent(
			new PageTransitionEvent('pageshow', { persisted: true }),
		);
	});
	await rows(page).first().click();
	await page.getByRole('link', { name: 'Back to Notes' }).click();
	await expect(page).toHaveURL('/notes/?tag=git');
});

test("a note's tag leads to the notes with that tag", async ({ page }) => {
	await page.goto('/notes/switch/');
	await page.locator('.meta').getByRole('link', { name: 'git' }).click();
	await expect(page).toHaveURL('/notes/?tag=git');
	await expect(field(page)).toBeVisible();
});

for (const query of ['page=2', 'tag=css', 'q=switch']) {
	test(`?${query} is filtered before anything is drawn`, async ({ page }) => {
		// Astro's module scripts are held back, so only the inline one can do it.
		await page.route('**/_astro/*.js', (route) => route.abort());
		await page.addInitScript(() => {
			document.addEventListener('readystatechange', () => {
				if (document.readyState !== 'interactive') return;
				document.documentElement.dataset.early = document
					.querySelectorAll('[data-tag]:not([hidden])')
					.length.toString();
			});
		});
		await page.goto(`/notes/?${query}`);
		const early = await page.locator('html').getAttribute('data-early');
		expect(Number(early)).toBeGreaterThan(0);
		expect(Number(early)).toBeLessThan(15);
	});
}

test.describe('without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	test('the notes are listed and the search is hidden', async ({ page }) => {
		await page.goto('/notes/');
		await expect(rows(page)).toHaveCount(17);
		await expect(field(page)).toBeHidden();
	});
});
