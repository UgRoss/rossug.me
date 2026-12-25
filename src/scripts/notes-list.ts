import { rememberList, rememberListOnReturn } from './list-address';
import { findNotes, readFilter, writeFilter } from './notes-filter';
import { showPage } from './pager';
import { readPage, writePage } from './pagination';

export const initNotesList = (root: HTMLElement) => {
	const input = root.querySelector<HTMLInputElement>('input');
	const token = root.querySelector<HTMLElement>('.token');
	const status = root.querySelector('[role="status"]');
	const pager = root.querySelector<HTMLElement>('.pager');
	const picked = root.querySelector('.picked');
	const clear = root.querySelector('.clear');
	const empty = root.querySelector<HTMLElement>('.empty');
	if (!input || !token || !status || !pager || !empty || !picked || !clear)
		return;

	const buttons = [...root.querySelectorAll<HTMLElement>('.filter')];
	const notes = [...root.querySelectorAll<HTMLElement>('[data-tag]')].map(
		(row) => ({
			row,
			tag: row.dataset.tag ?? '',
			title: row.querySelector('.title')?.textContent ?? '',
		}),
	);
	const tagOf = (button: HTMLElement) => button.dataset.filter ?? null;
	const tags = buttons.map(tagOf).filter((tag) => tag !== null);

	const filter = readFilter(location.search, tags);

	const render = (wanted: number, search: string) => {
		const found = findNotes(notes, filter).map(({ row }) => row);
		for (const { row } of notes) row.hidden = true;
		// Puts the best matches first, and the newest first again without a query.
		for (const row of found) row.parentElement?.append(row);
		for (const button of buttons) {
			button.setAttribute('aria-pressed', String(tagOf(button) === filter.tag));
		}
		token.hidden = filter.tag === null;
		picked.textContent = filter.tag;
		empty.hidden = found.length > 0;

		const { page, pages } = showPage(pager, found, wanted, search);
		status.textContent =
			`${found.length.toString()} ${found.length === 1 ? 'note' : 'notes'}` +
			(pages > 1 ? `, page ${page.toString()} of ${pages.toString()}` : '');
		rememberList(search);
	};

	const update = () => {
		// A new search starts on the first page.
		const search = writePage(writeFilter(location.search, filter), 1);
		render(1, search);
		try {
			history.replaceState(history.state, '', location.pathname + search);
		} catch {
			// Safari refuses when typing changes the address too often. The next
			// change catches up.
		}
	};

	input.addEventListener('input', () => {
		filter.query = input.value;
		update();
	});
	input.addEventListener('keydown', ({ key }) => {
		if (key === 'Escape' && input.value) {
			input.value = '';
			filter.query = '';
			update();
			return;
		}
		if (key !== 'Backspace' || input.value || filter.tag === null) return;
		filter.tag = null;
		update();
	});
	token.addEventListener('click', () => {
		filter.tag = null;
		update();
		// The token is gone, so keep focus in the field.
		input.focus();
	});
	clear.addEventListener('click', () => {
		input.value = '';
		filter.query = '';
		filter.tag = null;
		update();
		input.focus();
	});
	for (const button of buttons) {
		button.addEventListener('click', () => {
			filter.tag = tagOf(button);
			update();
		});
	}

	input.value = filter.query;
	render(readPage(location.search), location.search);
	rememberListOnReturn();
};
