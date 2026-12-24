import { expect, test } from '@playwright/test';

test.use({ colorScheme: 'light' });

test('the toggle overrides the system theme and is remembered', async ({
	page,
}) => {
	const html = page.locator('html');
	await page.goto('/');
	await expect(html).not.toHaveAttribute('data-theme');
	await page.getByRole('button', { name: 'Switch to dark theme' }).click();
	await expect(html).toHaveAttribute('data-theme', 'dark');
	await expect(html).toHaveCSS('color-scheme', 'dark');

	await page.goto('/uses/');
	await expect(html).toHaveAttribute('data-theme', 'dark');
	await page.getByRole('button', { name: 'Switch to light theme' }).click();
	await expect(html).toHaveAttribute('data-theme', 'light');
});

test('the stored theme applies before the first paint', async ({ page }) => {
	await page.addInitScript(() => {
		localStorage.setItem('theme', 'dark');
		document.addEventListener('readystatechange', () => {
			// Module scripts run after "interactive", so only the head script counts.
			if (document.readyState === 'interactive') {
				document.documentElement.dataset.early =
					document.documentElement.dataset.theme ?? 'none';
			}
		});
	});
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-early', 'dark');
});

test('the toggle label follows the system theme', async ({ page }) => {
	await page.goto('/');
	await page.emulateMedia({ colorScheme: 'dark' });
	await expect(
		page.getByRole('button', { name: 'Switch to light theme' }),
	).toBeVisible();
});

test.describe('without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	test('the toggle is hidden', async ({ page }) => {
		await page.goto('/');
		await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible();
		await expect(page.locator('#theme-toggle')).toBeHidden();
	});
});
