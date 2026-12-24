export type Theme = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'theme';

/** The theme in effect: the visitor's explicit choice, else the system's. */
export const effectiveTheme = (
	chosen: string | undefined,
	systemPrefersDark: boolean,
): Theme => {
	if (chosen === 'light' || chosen === 'dark') return chosen;
	return systemPrefersDark ? 'dark' : 'light';
};

export const oppositeTheme = (theme: Theme): Theme =>
	theme === 'dark' ? 'light' : 'dark';
