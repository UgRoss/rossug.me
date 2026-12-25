import { expect, test } from '@playwright/test';

test('home shows the intro and the newest posts', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('.intro p').first()).toBeVisible();
	const posts = page.getByRole('main').locator('[data-row]');
	await expect(posts).toHaveCount(3);
	await expect(posts.first()).toHaveAttribute('href', '/posts/newest/');
});

test('the collage describes its photos and hides its decoration', async ({
	page,
}) => {
	await page.goto('/');
	const collage = page.locator('.collage');
	const photos = collage.locator('figure');
	expect(await photos.count()).toBeGreaterThan(0);
	for (const photo of await photos.all()) {
		await expect(photo.locator('img')).toHaveAttribute('alt', /./);
		await expect(photo.locator('figcaption')).not.toBeEmpty();
	}
	const stamps = collage.locator('.stamp img');
	expect(await stamps.count()).toBeGreaterThan(0);
	for (const stamp of await stamps.all()) {
		await expect(stamp).toHaveAttribute('alt', '');
	}
	// The note repeats the heading, so only one of them is read out.
	await expect(collage.locator('.note')).toHaveAttribute('aria-hidden', 'true');
	const [first = ''] = await collage.locator('.line').allTextContents();
	await expect(page.getByRole('heading', { level: 1 })).toContainText(
		first.replace(',', '').trim(),
	);
});

for (const width of [320, 390, 600, 1280]) {
	test(`the collage fits a ${width.toString()}px screen`, async ({ page }) => {
		await page.setViewportSize({ height: 900, width });
		await page.goto('/');
		const overflow = await page.evaluate(() => {
			const { clientWidth, scrollWidth } = document.documentElement;
			return scrollWidth - clientWidth;
		});
		expect(overflow).toBe(0);
	});
}

test('the collage leaves room beside it, except on phones', async ({
	page,
}) => {
	const share = () =>
		page
			.locator('.collage')
			.evaluate(
				(collage) =>
					collage.clientWidth /
					(collage.parentElement?.querySelector('h1')?.clientWidth ?? 0),
			);
	await page.goto('/');
	await page.setViewportSize({ height: 900, width: 1280 });
	expect(await share()).toBeCloseTo(0.84, 2);
	await page.setViewportSize({ height: 900, width: 390 });
	expect(await share()).toBeCloseTo(1, 2);
});

test('nothing in the collage covers a caption', async ({ page }) => {
	// Everything in its place from the start.
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/');
	const covered = await page.locator('.collage').evaluate((collage) => {
		for (const stamp of collage.querySelectorAll<HTMLElement>('.stamp')) {
			stamp.style.pointerEvents = 'auto';
		}
		return [...collage.querySelectorAll('figcaption')]
			.filter((caption) => {
				caption.scrollIntoView({ block: 'center' });
				const text = document.createRange();
				text.selectNodeContents(caption);
				const { height, left, right, top } = text.getBoundingClientRect();
				return [left + 2, (left + right) / 2, right - 2].some(
					(x) => document.elementFromPoint(x, top + height / 2) !== caption,
				);
			})
			.map(({ textContent }) => textContent);
	});
	expect(covered).toEqual([]);
});
