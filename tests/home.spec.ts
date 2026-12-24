import { expect, test } from '@playwright/test';

test('home shows the intro and the newest posts', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1 })).toContainText('hello');
	const posts = page.getByRole('main').locator('[data-row]');
	await expect(posts).toHaveCount(3);
	await expect(posts.first()).toHaveAttribute('href', '/posts/newest/');
});

test('the collage describes its photos and hides its decoration', async ({
	page,
}) => {
	await page.goto('/');
	const collage = page.locator('.collage');
	await expect(collage.locator('figcaption')).toHaveText([
		'Agra, India',
		'Erciyes, Turkey',
		'Málaga, Spain',
	]);
	await expect(collage.getByRole('img')).toHaveCount(3);
	await expect(collage.locator('img')).toHaveCount(8);
	await expect(page.getByText('привіт')).toHaveCount(2);
	await expect(page.getByRole('heading', { level: 1 })).toHaveText(
		/^hello, hola, привіт/,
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

test('nothing in the collage covers a caption', async ({ page }) => {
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
