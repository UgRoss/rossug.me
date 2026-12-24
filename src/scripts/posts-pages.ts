import { showPage } from './pager';
import { readPage } from './pagination';

export const initPostsPages = (root: HTMLElement) => {
	const pager = root.querySelector<HTMLElement>('.pager');
	const status = root.querySelector('[role="status"]');
	if (!pager || !status) return;

	const rows = [...root.querySelectorAll<HTMLElement>('.list [data-row]')];
	const { page, pages } = showPage(pager, rows, readPage(location.search));
	status.textContent = `Page ${page.toString()} of ${pages.toString()}`;
};
