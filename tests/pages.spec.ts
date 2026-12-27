import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = [
	'/',
	'/posts/',
	'/notes/',
	'/uses/',
	'/reading/',
	'/posts/newest/',
	'/notes/?tag=git',
	'/notes/switch/',
	'/missing/',
];

for (const path of pages) {
	for (const colorScheme of ['light', 'dark'] as const) {
		test(`${path} has no accessibility violations in ${colorScheme}`, async ({
			page,
		}) => {
			// Text that is still fading in has no contrast to measure.
			await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
			await page.goto(path);
			const { violations } = await new AxeBuilder({ page }).analyze();
			expect(violations).toEqual([]);
		});
	}
}

test('the menu fits on one line of a phone', async ({ page }) => {
	await page.setViewportSize({ height: 800, width: 360 });
	await page.goto('/');
	const nav = page.getByRole('navigation', { name: 'Main' });
	const middles = await nav.locator('a, button').evaluateAll((items) =>
		items.map((item) => {
			const { bottom, top } = item.getBoundingClientRect();
			return Math.round((top + bottom) / 20);
		}),
	);
	expect(new Set(middles).size).toBe(1);
});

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

test('the skip link moves focus past the navigation', async ({ page }) => {
	await page.goto('/posts/');
	await page.keyboard.press('Tab');
	const skip = page.getByRole('link', { name: 'Skip to content' });
	await expect(skip).toBeFocused();
	await expect(skip).toBeInViewport();
	await page.keyboard.press('Enter');
	await expect(page.locator('#main')).toBeFocused();
});

test('the navigation marks the current page', async ({ page }) => {
	await page.goto('/');
	const nav = page.getByRole('navigation', { name: 'Main' });
	await expect(nav.locator('[aria-current]')).toHaveText('Home');
	await nav.getByRole('link', { name: 'Uses' }).click();
	await expect(page).toHaveURL('/uses/');
	await expect(nav.locator('[aria-current]')).toHaveText('Uses');
});

test('high contrast mode still marks the current page', async ({ page }) => {
	await page.emulateMedia({ forcedColors: 'active' });
	await page.goto('/uses/');
	const nav = page.getByRole('navigation', { name: 'Main' });
	const border = (name: string) =>
		nav
			.getByRole('link', { name })
			.evaluate((link) => getComputedStyle(link).borderBottomColor);
	expect(await border('Uses')).not.toBe(await border('Home'));
});

test('no page scrolls sideways at 320px', async ({ page }) => {
	await page.setViewportSize({ height: 640, width: 320 });
	for (const path of pages) {
		await page.goto(path);
		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - window.innerWidth,
		);
		expect(overflow, path).toBeLessThanOrEqual(0);
	}
});

test('every page keeps the space of the scrollbar', async ({ page }) => {
	// Test browsers hide their scrollbars, so the shift itself cannot be seen.
	await page.goto('/posts/');
	await expect(page.locator('html')).toHaveCSS('overflow-y', 'scroll');
});

test('the menu wraps when the text is large', async ({ page }) => {
	await page.setViewportSize({ height: 800, width: 390 });
	await page.goto('/');
	await page.locator('html').evaluate((root) => {
		root.style.fontSize = '32px';
	});
	const nav = page.getByRole('navigation', { name: 'Main' });
	const edges = await nav
		.locator('a, button')
		.evaluateAll((items) =>
			items.map((item) => item.getBoundingClientRect().right),
		);
	expect(Math.max(...edges)).toBeLessThanOrEqual(390);
});

test('fonts are self-hosted and few are preloaded', async ({
	baseURL,
	page,
}) => {
	const fonts: string[] = [];
	page.on('request', (request) => {
		if (request.resourceType() === 'font') fonts.push(request.url());
	});
	await page.goto('/posts/');
	await page.evaluate(() => document.fonts.ready.then(() => null));
	expect(fonts.length).toBeGreaterThan(0);
	expect(fonts.filter((url) => !url.startsWith(`${baseURL ?? ''}/`))).toEqual(
		[],
	);
	await expect(page.locator('link[rel="preload"][as="font"]')).toHaveCount(2);
});

test('unknown addresses get the 404 page', async ({ page }) => {
	const response = await page.goto('/missing/');
	expect(response?.status()).toBe(404);
	await expect(
		page.getByRole('heading', { name: 'Page not found' }),
	).toBeVisible();
	await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
		'content',
		'noindex',
	);
	await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
	// Only the text, with links to go on from.
	await expect(page.getByRole('main')).toContainText(
		'Try the home page, posts or notes.',
	);
	await expect(page.getByRole('navigation')).toHaveCount(0);
	await expect(page.getByRole('contentinfo')).toHaveCount(0);
	await expect(page.getByRole('main').getByRole('link')).toHaveCount(3);
});
