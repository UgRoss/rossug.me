import { expect, test } from '@playwright/test';

const post = '/posts/newest/';

test('a post opens from the list and links back', async ({ page }) => {
	await page.goto('/posts/');
	await page
		.getByRole('main')
		.getByRole('link', { name: /newest/ })
		.click();
	await expect(page).toHaveURL(post);
	const nav = page.getByRole('navigation', { name: 'Main' });
	await expect(nav.locator('[aria-current]')).toHaveText('Posts');
	await page.getByRole('link', { name: 'Back to Posts' }).click();
	await expect(page).toHaveURL('/posts/');
});

test('the back arrow lines up with its text', async ({ page }) => {
	await page.goto(post);
	const back = page.getByRole('link', { name: 'Back to Posts' });
	const offset = await back.evaluate((link) => {
		const middle = (box?: DOMRect) => (box ? box.top + box.height / 2 : NaN);
		return Math.abs(
			middle(link.querySelector('svg')?.getBoundingClientRect()) -
				middle(link.querySelector('span')?.getBoundingClientRect()),
		);
	});
	expect(offset).toBeLessThanOrEqual(1);
});

test('posts are split into pages of 8', async ({ page }) => {
	const rows = page.locator('.list [data-row]:visible');
	const pager = page.getByRole('navigation', { name: 'Pages of posts' });
	await page.goto('/posts/');
	await expect(rows).toHaveCount(8);
	await pager.getByRole('link', { name: 'Next' }).click();
	await expect(page).toHaveURL('/posts/?page=2');
	await expect(rows).toHaveCount(2);
	await expect(pager.getByText('2 / 2')).toBeVisible();
	await pager.getByRole('link', { name: 'Prev' }).click();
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
	await page.goto('/posts/nested/middle/');
	const more = page.getByRole('navigation', { name: 'More posts' });
	await expect(more.getByRole('link', { name: /Newer$/ })).toHaveAttribute(
		'href',
		'/posts/newest/',
	);
	await expect(more.getByRole('link', { name: /Older$/ })).toHaveAttribute(
		'href',
		'/posts/oldest/',
	);
});

test.describe('code blocks', () => {
	test('copy the source without line numbers', async ({ page }) => {
		// Browsers differ in who may read the clipboard, so catch the write.
		await page.addInitScript(() => {
			Object.defineProperty(navigator, 'clipboard', {
				value: {
					writeText: (text: string) => {
						document.documentElement.dataset.copied = text;
						return Promise.resolve();
					},
				},
			});
		});
		await page.goto(post);
		await page.getByRole('button', { name: 'copy sample.ts code' }).click();
		await expect(
			page.getByRole('button', { name: 'copied sample.ts code' }),
		).toBeVisible();
		const text = await page.locator('html').getAttribute('data-copied');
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
	const list = page.locator('.list .slide');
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

test('a wide table scrolls by keyboard, not the page', async ({ page }) => {
	await page.setViewportSize({ height: 640, width: 320 });
	await page.goto(post);
	const table = page.getByRole('group', { name: 'Table' });
	await expect(table).toHaveAttribute('tabindex', '0');
	const { clientWidth, scrollWidth } = await table.evaluate((box) => ({
		clientWidth: box.clientWidth,
		scrollWidth: box.scrollWidth,
	}));
	expect(scrollWidth).toBeGreaterThan(clientWidth);
});

test('headings link to themselves', async ({ page }) => {
	await page.goto(post);
	const link = page.getByRole('link', { name: /^Link to “/ }).first();
	const href = await link.getAttribute('href');
	expect(href).toMatch(/^#./);
	await link.focus();
	await expect(link).toHaveCSS('opacity', '1');
	await page.keyboard.press('Enter');
	expect(new URL(page.url()).hash).toBe(href);
	await expect(page.locator(href ?? '')).toBeInViewport();
});

test('a post prints in light colours, without the controls', async ({
	page,
}) => {
	await page.goto(post);
	const color = () =>
		page
			.locator('.prose p')
			.first()
			.evaluate((text) => getComputedStyle(text).color);
	await page.emulateMedia({ colorScheme: 'light' });
	const light = await color();
	await page.locator('html').evaluate((root) => {
		root.dataset.theme = 'dark';
	});
	expect(await color()).not.toBe(light);
	await page.emulateMedia({ colorScheme: 'light', media: 'print' });
	expect(await color()).toBe(light);
	await expect(page.getByRole('navigation')).toHaveCount(0);
	await expect(page.locator('.code-block button').first()).toBeHidden();
});

test('drafts are not published', async ({ page }) => {
	await page.goto('/posts/');
	await expect(page.locator('.list [data-row]')).toHaveCount(10);
	await expect(page.getByText('unfinished')).toHaveCount(0);
	const response = await page.goto('/posts/unfinished/');
	expect(response?.status()).toBe(404);
});
