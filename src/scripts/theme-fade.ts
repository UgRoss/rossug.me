let latest: undefined | ViewTransition;

/** Fades from one theme to the other, where the browser can and may. */
export const fadeTheme = (change: () => void) => {
	const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (calm || !('startViewTransition' in document)) {
		change();
		return;
	}

	// global.css gives the theme a plain fade, unlike a change of page.
	const root = document.documentElement;
	root.dataset.themeFade = '';
	const transition = document.startViewTransition(change);
	latest = transition;
	void transition.finished.finally(() => {
		// A second click cuts the first fade short, and needs the mark itself.
		if (latest === transition) delete root.dataset.themeFade;
	});
};
