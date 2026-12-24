import { effectiveTheme, oppositeTheme, THEME_STORAGE_KEY } from './theme';

export const initThemeToggle = (button: HTMLElement) => {
	const root = document.documentElement;
	const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
	const next = () =>
		oppositeTheme(effectiveTheme(root.dataset.theme, systemDark.matches));

	const updateLabel = () => {
		button.setAttribute('aria-label', `Switch to ${next()} theme`);
	};

	button.addEventListener('click', () => {
		const theme = next();
		root.dataset.theme = theme;
		try {
			localStorage.setItem(THEME_STORAGE_KEY, theme);
		} catch {
			// Storage can be blocked; the choice then lasts for this page view.
		}
		updateLabel();
	});

	// Without an explicit choice the page follows the system, so the label must too.
	systemDark.addEventListener('change', updateLabel);
	updateLabel();
};
