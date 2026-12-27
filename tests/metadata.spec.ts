import { expect, test } from '@playwright/test';

test('the feed lists published posts, newest first', async ({ request }) => {
	const response = await request.get('/rss.xml');
	expect(response.ok()).toBe(true);
	const links = [...(await response.text()).matchAll(/<link>(.*?)<\/link>/g)];
	expect(links.map(([, link]) => link).slice(0, 4)).toEqual([
		'https://rossug.me/',
		'https://rossug.me/posts/newest/',
		'https://rossug.me/posts/nested/middle/',
		'https://rossug.me/posts/oldest/',
	]);
});

test('the notes have their own feed', async ({ page, request }) => {
	const text = await (await request.get('/notes/rss.xml')).text();
	expect(text).toContain('https://rossug.me/notes/switch/');
	await page.goto('/');
	await expect(
		page.locator('link[type="application/rss+xml"][href="/notes/rss.xml"]'),
	).toHaveCount(1);
});

test('drafts stay out of the feeds, the sitemap and the lists', async ({
	request,
}) => {
	for (const path of [
		'/rss.xml',
		'/notes/rss.xml',
		'/sitemap-0.xml',
		'/posts/',
		'/notes/',
	]) {
		const response = await request.get(path);
		expect(response.ok(), path).toBe(true);
		expect(await response.text(), path).not.toContain('unfinished');
	}
});

test('robots.txt points to the sitemap', async ({ request }) => {
	const text = await (await request.get('/robots.txt')).text();
	expect(text).toContain('Sitemap: https://rossug.me/sitemap-index.xml');
});

for (const [path, type] of [
	['/', 'website'],
	['/posts/newest/', 'article'],
	['/posts/oldest/', 'article'],
	['/notes/switch/', 'article'],
] as const) {
	test(`${path} has a link preview`, async ({ page, request }) => {
		await page.goto(path);
		const meta = (property: string) =>
			page.locator(`meta[property="${property}"]`).getAttribute('content');
		expect(await meta('og:type')).toBe(type);
		expect(await meta('og:url')).toBe(`https://rossug.me${path}`);
		expect(await meta('og:title')).toBeTruthy();
		const image = new URL((await meta('og:image')) ?? '');
		const response = await request.get(image.pathname);
		expect(response.headers()['content-type']).toMatch(/^image\/(png|jpeg)$/);
		if (path === '/posts/oldest/') {
			expect(image.pathname).toBe('/og/posts/oldest.png');
		}
	});
}

for (const [path, title] of [
	['/', 'Ross Ugryniuk, frontend engineer'],
	['/posts/', 'Posts · Ross Ugryniuk'],
	['/uses/', 'Setup · Ross Ugryniuk'],
	['/missing/', 'Page not found · Ross Ugryniuk'],
] as const) {
	test(`${path} is titled "${title}"`, async ({ page }) => {
		await page.goto(path);
		await expect(page).toHaveTitle(title);
	});
}
