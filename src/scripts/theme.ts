export type Theme = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'theme';

/**
 * The page background, for the browser's own bar on phones. A test keeps it in
 * step with --bg in tokens.css.
 */
export const pageColors: Record<Theme, string> = {
	dark: '#22252b',
	light: '#f4f4f2',
};

/** A stored or chosen theme, if it is one we know. */
export const parseTheme = (value: null | string | undefined) =>
	value === 'light' || value === 'dark' ? value : undefined;

/** The theme in effect: the visitor's explicit choice, else the system's. */
export const effectiveTheme = (
	chosen: string | undefined,
	systemPrefersDark: boolean,
): Theme => parseTheme(chosen) ?? (systemPrefersDark ? 'dark' : 'light');

export const oppositeTheme = (theme: Theme): Theme =>
	theme === 'dark' ? 'light' : 'dark';
