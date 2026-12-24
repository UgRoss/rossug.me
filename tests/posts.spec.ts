import { expect, test } from '@playwright/test';

const post = '/posts/sliding-hover-highlight/';

test('a post opens from the list and links back', async ({ page }) => {
	await page.goto('/posts/');
	await page
		.getByRole('main')
		.getByRole('link', { name: /hover highlight/ })
		.click();
	await expect(page).toHaveURL(post);
	const nav = page.getByRole('navigation', { name: 'Main' });
	await expect(nav.locator('[aria-current]')).toHaveText('Posts');
	await page.getByRole('link', { name: '← Posts' }).click();
	await expect(page).toHaveURL('/posts/');
});

test('a post shows all its tags', async ({ page }) => {
	await page.goto(post);
	await expect(page.locator('.meta .tag')).toHaveText([
		'css',
		'typescript',
		'ui',
	]);
});

test('newer and older links lead to the neighbouring posts', async ({
	page,
}) => {
	await page.goto('/posts/');
	const links = page.getByRole('main').locator('[data-row]');
	const hrefs = await links.evaluateAll((rows) =>
		rows.map((row) => row.getAttribute('href')),
	);
	const [first, second, third] = hrefs;
	await page.goto(second ?? '');
	const more = page.getByRole('navigation', { name: 'More posts' });
	await expect(more.getByRole('link', { name: /Newer$/ })).toHaveAttribute(
		'href',
		first ?? '',
	);
	await expect(more.getByRole('link', { name: /Older$/ })).toHaveAttribute(
		'href',
		third ?? '',
	);
});

test.describe('code blocks', () => {
	test('copy the source without line numbers', async ({ context, page }) => {
		await context.grantPermissions(['clipboard-read', 'clipboard-write']);
		await page.goto(post);
		const block = page.locator('.code-block').nth(1);
		await block.getByRole('button', { name: 'copy' }).click();
		await expect(block.getByRole('button')).toHaveText('copied');
		const text = await page.evaluate(() => navigator.clipboard.readText());
		expect(text).toMatch(/^const show = \(row: HTMLElement\) => \{\n {2}\S/);
		expect(text).toMatch(/\n\};$/);
	});

	test('number lines on wide screens only', async ({ isMobile, page }) => {
		await page.goto(post);
		const content = await page
			.locator('.code-block .ln')
			.first()
			.evaluate((line) => getComputedStyle(line, '::before').display);
		expect(content).toBe(isMobile ? 'none' : 'inline-block');
	});
});

test('one highlight follows keyboard focus and leaves with it', async ({
	page,
}) => {
	await page.goto('/posts/');
	const list = page.locator('.slide');
	const rows = list.locator('[data-row]');
	await page.getByRole('button', { name: /theme/ }).focus();
	await page.keyboard.press('Tab');
	await expect(rows.nth(0)).toBeFocused();
	await expect(list).toHaveClass(/is-on/);
	await page.keyboard.press('Tab');
	const top = await rows
		.nth(1)
		.evaluate((row) => `${(row as HTMLElement).offsetTop.toString()}px`);
	await expect
		.poll(() =>
			list.evaluate((el) => (el as HTMLElement).style.getPropertyValue('--y')),
		)
		.toBe(top);
	await page.getByRole('link', { name: 'Colophon' }).focus();
	await expect(list).not.toHaveClass(/is-on/);
});
