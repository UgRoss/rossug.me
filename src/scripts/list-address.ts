// Remembers which page and filter of a list was open, for the "back to" link on
// the entries it leads to. The browser's own Back button keeps them already.
const key = (path: string) => `list:${path}`;

export const rememberList = (search: string) => {
	try {
		sessionStorage.setItem(key(location.pathname), search);
	} catch {
		// Storage can be blocked; the link then leads to the plain list.
	}
};

/**
 * A page that Back brings out of the browser's cache does not run its scripts
 * again, and the list may have been opened with another address since.
 */
export const rememberListOnReturn = () => {
	addEventListener('pageshow', ({ persisted }) => {
		if (persisted) rememberList(location.search);
	});
};

export const initBackLink = (link: HTMLAnchorElement) => {
	try {
		link.search = sessionStorage.getItem(key(link.pathname)) ?? '';
	} catch {
		// As above.
	}
};
