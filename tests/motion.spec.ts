import { expect, type Page, test } from '@playwright/test';

/** Keeps the names of the animations a change of page or theme runs. */
const recordFades = (page: Page) =>
	page.addInitScript(() => {
		const record = (transition: null | ViewTransition) => {
			void transition?.ready.then(() => {
				document.documentElement.dataset.ran = document
					.getAnimations()
					.map((animation) => (animation as CSSAnimation).animationName)
					.join(' ');
			});
		};
		addEventListener('pagereveal', ({ viewTransition }) => {
			record(viewTransition);
		});
		const start = document.startViewTransition.bind(document);
		document.startViewTransition = (update) => {
			const transition = start(update);
			record(transition);
			return transition;
		};
	});

test('pages fade into each other', async ({ page }) => {
	await recordFades(page);
	await page.goto('/posts/');
	await page.getByRole('link', { name: 'Uses' }).click();
	await expect(page).toHaveURL('/uses/');
	await expect(page.locator('html')).toHaveAttribute('data-ran', /page-in/);
});

test('themes fade into each other, without moving the page', async ({
	page,
}) => {
	await recordFades(page);
	await page.goto('/posts/');
	const html = page.locator('html');
	await page.getByRole('button', { name: /^Switch to/ }).click();
	await expect(html).toHaveAttribute('data-ran', /theme-in/);
	await expect(html).not.toHaveAttribute('data-ran', /page-in/);
	await expect(html).not.toHaveAttribute('data-theme-fade');
});

test('two quick clicks on the toggle end where they began', async ({
	page,
}) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/posts/');
	await page.locator('#theme-toggle').evaluate((button: HTMLElement) => {
		button.click();
		button.click();
	});
	const html = page.locator('html');
	await expect(html).toHaveAttribute('data-theme', 'light');
	await expect(html).not.toHaveAttribute('data-theme-fade');
});

test('the collage waits for its photos, then every piece appears', async ({
	page,
}) => {
	const held: (() => void)[] = [];
	await page.route('**/*.webp', async (route) => {
		await new Promise<void>((resolve) => held.push(resolve));
		await route.continue();
	});
	await page.goto('/', { waitUntil: 'domcontentloaded' });
	const collage = page.locator('.collage');
	await expect(collage).toHaveAttribute('data-waiting');
	await expect(page.locator('.piece').first()).toHaveCSS('opacity', '0');
	for (const release of held) release();
	await expect(collage).not.toHaveAttribute('data-waiting');
	for (const piece of await page.locator('.piece').all()) {
		await expect(piece).toHaveCSS('opacity', '1');
	}
});

test('nothing moves when the visitor asks for less motion', async ({
	page,
}) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await recordFades(page);
	await page.goto('/');
	await expect(page.locator('.piece').first()).toHaveCSS(
		'animation-name',
		'none',
	);
	await page.getByRole('button', { name: /^Switch to/ }).click();
	await expect(page.locator('html')).toHaveAttribute('data-theme');
	await page.getByRole('link', { exact: true, name: 'Uses' }).click();
	await expect(page).toHaveURL('/uses/');
	await expect(page.locator('html')).not.toHaveAttribute('data-ran');
});
