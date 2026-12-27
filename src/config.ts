/** Who the site belongs to and where it lives. */
export const site = {
	github: 'https://github.com/UgRoss',
	language: 'en',
	name: 'Ross Ugryniuk',
	tagline: 'Posts on frontend, and life off-screen.',
	/** Of the home page. Other pages add the name to their own. */
	title: 'Ross Ugryniuk, frontend engineer',
	url: 'https://rossug.me',
};

/** How many entries a list shows at once. */
export const perPage = { home: 3, notes: 15, posts: 8 };

/**
 * Widths in px for the `sizes` of images, which cannot read CSS variables.
 * A test keeps `page`, `content` and `phone` in step with the styles. `prose` is
 * `--measure` (64ch) in px, which only a browser can work out exactly.
 */
export const layout = { content: 700, page: 780, phone: 520, prose: 650 };
