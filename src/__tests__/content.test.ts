import { globSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const root = new URL('../../content/', import.meta.url).pathname;

// YAML quietly turns 2026-02-30 into 2 March, before the schema sees it.
it.each(globSync('{posts,notes}/**/*.{md,mdx}', { cwd: root }))(
	'%s has a date that exists',
	(file) => {
		const source = readFileSync(root + file, 'utf8');
		const date = /^date:\s*['"]?([^\s'"]+)/m.exec(source)?.[1] ?? '';
		const parsed = new Date(date);
		expect(Number.isNaN(parsed.getTime()) ? '' : parsed.toISOString()).toBe(
			`${date}T00:00:00.000Z`,
		);
	},
);
