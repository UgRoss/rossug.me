import { expect, test } from '@playwright/test';

const paths = [
	'/',
	'/posts/',
	'/posts/newest/',
	'/notes/?tag=css',
	'/uses/',
	'/colophon/',
];

for (const path of paths) {
	test(`${path} works within its content security policy`, async ({ page }) => {
		const violations: string[] = [];
		page.on('console', (message) => {
			if (message.text().includes('Content Security Policy')) {
				violations.push(message.text());
			}
		});
		await page.goto(path, { waitUntil: 'networkidle' });
		await expect(
			page.locator('meta[http-equiv="content-security-policy"]'),
		).toHaveCount(1);
		expect(violations).toEqual([]);
	});
}

test('a script the site did not ship is blocked', async ({ page }) => {
	await page.goto('/');
	const ran = await page.evaluate(() => {
		const script = document.createElement('script');
		script.textContent = 'document.documentElement.dataset.injected = "yes"';
		document.head.append(script);
		return document.documentElement.dataset.injected;
	});
	expect(ran).toBeUndefined();
});
