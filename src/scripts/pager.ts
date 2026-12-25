import { pageOf, writePage } from './pagination';

/**
 * Shows one page of `rows` and points the pager's links at the pages around it.
 * The links are real ones, so scrolling, focus and Back are up to the browser.
 */
export const showPage = (
	pager: HTMLElement,
	rows: readonly HTMLElement[],
	wanted: number,
	search: string,
) => {
	const perPage = Number(pager.dataset.perPage);
	const { end, page, pages, start } = pageOf(rows.length, perPage, wanted);
	for (const [index, row] of rows.entries()) {
		row.hidden = index < start || index >= end;
	}

	const point = (rel: 'next' | 'prev', to: number) => {
		const link = pager.querySelector<HTMLAnchorElement>(`[rel="${rel}"]`);
		if (!link) return;
		link.hidden = to < 1 || to > pages;
		link.href = location.pathname + writePage(search, to);
	};
	point('prev', page - 1);
	point('next', page + 1);
	const count = pager.querySelector('.count');
	if (count) count.textContent = `${page.toString()} / ${pages.toString()}`;
	pager.hidden = pages === 1;

	return { page, pages };
};
