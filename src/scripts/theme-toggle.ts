import { applyStoredTheme, applyTheme } from './apply-theme';
import { effectiveTheme, oppositeTheme, THEME_STORAGE_KEY } from './theme';
import { fadeTheme } from './theme-fade';

export const initThemeToggle = (button: HTMLElement) => {
	const root = document.documentElement;
	const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
	const next = () =>
		oppositeTheme(effectiveTheme(root.dataset.theme, systemDark.matches));

	const updateLabel = () => {
		button.setAttribute('aria-label', `Switch to ${next()} theme`);
	};
	const sync = () => {
		applyStoredTheme();
		updateLabel();
	};

	const toggle = () => {
		const theme = next();
		applyTheme(theme);
		try {
			localStorage.setItem(THEME_STORAGE_KEY, theme);
		} catch {
			// Storage can be blocked; the choice then lasts for this page view.
		}
		updateLabel();
	};

	button.addEventListener('click', () => {
		fadeTheme(toggle);
	});

	// The theme can change while this page is not looking: in another tab, or on
	// a later page before Back brings this one out of the browser's cache.
	window.addEventListener('storage', ({ key }) => {
		if (key === THEME_STORAGE_KEY || key === null) sync();
	});
	window.addEventListener('pageshow', ({ persisted }) => {
		if (persisted) sync();
	});

	// Without an explicit choice the page follows the system, so the label must too.
	systemDark.addEventListener('change', updateLabel);
	updateLabel();
};
