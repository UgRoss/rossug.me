import { globSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

import { layout } from '../config';
import { pageColors } from '../scripts/theme';

const css = readFileSync(
	new URL('../styles/tokens.css', import.meta.url),
	'utf8',
);

it('image widths follow the page width and its gutters', () => {
	const page = Number(/--page-width: (\d+)px/.exec(css)?.[1]);
	const gutter = Number(/--gutter: clamp\(.*, (\d+)px\)/.exec(css)?.[1]);
	expect(layout.page).toBe(page);
	expect(layout.content).toBe(page - 2 * gutter);
});

it('every phone breakpoint is the one in the config', () => {
	const src = new URL('..', import.meta.url).pathname;
	const widths = globSync('**/*.{css,astro}', { cwd: src }).flatMap((file) =>
		[...readFileSync(src + file, 'utf8').matchAll(/\(width <= (\d+)px\)/g)].map(
			([, width]) => Number(width),
		),
	);
	expect(new Set(widths)).toEqual(new Set([layout.phone]));
});

it('the browser bar matches the page background', () => {
	const [, light, dark] = /--bg: light-dark\((#\w+), (#\w+)\)/.exec(css) ?? [];
	expect(pageColors).toEqual({ dark, light });
});
