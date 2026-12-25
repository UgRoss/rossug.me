import { rememberList, rememberListOnReturn } from './list-address';
import { showPage } from './pager';
import { readPage } from './pagination';

export const initPostsList = (root: HTMLElement) => {
	const pager = root.querySelector<HTMLElement>('.pager');
	if (!pager) return;

	const rows = [...root.querySelectorAll<HTMLElement>('.list [data-row]')];
	const { search } = location;
	showPage(pager, rows, readPage(search), search);
	rememberList(search);
	rememberListOnReturn();
};
