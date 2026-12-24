// The list pages hold every row and show one page of them, picked by `?page=2`.
// That keeps the site static, works together with the notes search, and leaves
// the whole list to visitors without JavaScript.

/** The page to show, kept within the pages that exist, and its rows. */
export const pageOf = (total: number, perPage: number, wanted: number) => {
	const pages = Math.max(1, Math.ceil(total / perPage));
	const page = Math.min(wanted, pages);
	return { end: page * perPage, page, pages, start: (page - 1) * perPage };
};

/** Reads `?page=2`. Anything that is not a page number is page 1. */
export const readPage = (search: string) => {
	const page = Number(new URLSearchParams(search).get('page'));
	return Number.isInteger(page) && page > 0 ? page : 1;
};

/** The query string for a page, keeping the other parameters. */
export const writePage = (search: string, page: number) => {
	const params = new URLSearchParams(search);
	params.delete('page');
	if (page > 1) params.set('page', page.toString());
	const result = params.toString();
	return result && `?${result}`;
};
