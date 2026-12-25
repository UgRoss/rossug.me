import { pageColors, parseTheme, type Theme, THEME_STORAGE_KEY } from './theme';

/** Shows a theme, or the system's when there is none. */
export const applyTheme = (theme: Theme | undefined) => {
	const root = document.documentElement;
	if (theme) root.dataset.theme = theme;
	else delete root.dataset.theme;

	for (const meta of document.querySelectorAll<HTMLMetaElement>(
		'meta[name="theme-color"]',
	)) {
		const scheme = meta.media.includes('dark') ? 'dark' : 'light';
		meta.content = pageColors[theme ?? scheme];
	}
};

export const applyStoredTheme = () => {
	try {
		applyTheme(parseTheme(localStorage.getItem(THEME_STORAGE_KEY)));
	} catch {
		// Storage can be blocked; the system theme applies.
	}
};
