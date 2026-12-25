let latest: undefined | ViewTransition;

/** Fades from the page as it is to the page as changed, if the browser can. */
export const fade = (change: () => void) => {
	const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (calm || !('startViewTransition' in document)) {
		change();
		return;
	}

	// global.css gives this a plain fade in place, unlike a change of page.
	const root = document.documentElement;
	root.dataset.fade = '';
	const transition = document.startViewTransition(change);
	latest = transition;
	void transition.finished.finally(() => {
		// A second change cuts the first fade short, and needs the mark itself.
		if (latest === transition) delete root.dataset.fade;
	});
};
