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

test('quick clicks are not lost', async ({ page }) => {
	await page.goto('/uses/');
	const next = page.getByRole('button', { name: 'Next photo' });
	const count = await page.locator('.gallery figure').count();
	await next.evaluate((button, clicks) => {
		for (let n = 0; n < clicks; n += 1) (button as HTMLElement).click();
	}, count - 1);
	await expect(page.locator('.position')).toHaveText(
		`${count.toString()} / ${count.toString()}`,
	);
});

test('every photo is printed', async ({ page }) => {
	await page.goto('/uses/');
	await page.emulateMedia({ media: 'print' });
	const lefts = await page
		.locator('.gallery figure')
		.evaluateAll((figures) =>
			figures.map((figure) => figure.getBoundingClientRect().left),
		);
	expect(lefts.length).toBeGreaterThan(1);
	expect(new Set(lefts).size).toBe(1);
	await expect(page.locator('.gallery .bar')).toBeHidden();
});

test('the header has a stamp that screen readers skip', async ({ page }) => {
	await page.goto('/uses/');
	const stamp = page.locator('header img');
	await expect(stamp).toBeInViewport();
	await expect(stamp).toHaveAttribute('alt', '');
	// Beside the title, not above it.
	const title = await page.getByRole('heading', { level: 1 }).boundingBox();
	const image = await stamp.boundingBox();
	expect(image?.y).toBeLessThan(title?.y ?? 0);
	expect(image?.x).toBeGreaterThan(title?.x ?? 0);
});
