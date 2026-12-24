import { expect, test } from '@playwright/test';

test('the gallery steps through the photos and stops at the ends', async ({
	page,
}) => {
	await page.goto('/uses/');
	const gallery = page.getByRole('region', { name: 'Photos of my setup' });
	const previous = gallery.getByRole('button', { name: 'Previous photo' });
	const next = gallery.getByRole('button', { name: 'Next photo' });
	const count = await gallery.locator('figure').count();
	const position = (n: number) =>
		gallery.getByText(`${n.toString()} / ${count.toString()}`);

	await expect(position(1)).toBeVisible();
	await expect(previous).toHaveAttribute('aria-disabled', 'true');
	for (let n = 2; n <= count; n += 1) {
		await next.click();
		await expect(position(n)).toBeVisible();
	}
	await expect(next).toHaveAttribute('aria-disabled', 'true');
	await expect(previous).toHaveAttribute('aria-disabled', 'false');
	const last = gallery.locator('figure').last();
	await expect(gallery.locator('.caption')).toHaveText(
		(await last.getAttribute('data-caption')) ?? '',
	);
});
