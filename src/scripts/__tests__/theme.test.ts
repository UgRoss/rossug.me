import { describe, expect, it } from 'vitest';

import { effectiveTheme, oppositeTheme } from '@/scripts/theme';

describe('effectiveTheme', () => {
	it.each([
		['light', true, 'light'],
		['dark', false, 'dark'],
		[undefined, true, 'dark'],
		[undefined, false, 'light'],
		['sepia', true, 'dark'],
	] as const)('%s with system dark %s is %s', (chosen, systemDark, theme) => {
		expect(effectiveTheme(chosen, systemDark)).toBe(theme);
	});
});

it('oppositeTheme switches between the two themes', () => {
	expect(oppositeTheme('light')).toBe('dark');
	expect(oppositeTheme('dark')).toBe('light');
});
