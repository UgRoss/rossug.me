import { matches, readFilter, writeFilter } from './notes-filter';
import { showPage } from './pager';
import { readPage, writePage } from './pagination';

export const initNotesSearch = (root: HTMLElement) => {
	const input = root.querySelector<HTMLInputElement>('input');
	const token = root.querySelector<HTMLElement>('.token');
	const status = root.querySelector('[role="status"]');
	const pager = root.querySelector<HTMLElement>('.pager');
	const empty = root.querySelector<HTMLElement>('.empty');
	if (!input || !token || !status || !pager || !empty) return;

	const buttons = [...root.querySelectorAll<HTMLElement>('.filter')];
	const rows = [...root.querySelectorAll<HTMLElement>('[data-tag]')];
	const tagOf = (button: HTMLElement) => button.dataset.filter ?? null;
	const tags = buttons.map(tagOf).filter((tag) => tag !== null);

	const filter = readFilter(location.search, tags);

	const render = (wanted: number) => {
		const found: HTMLElement[] = [];
		for (const row of rows) {
			const note = {
				tag: row.dataset.tag ?? '',
				title: row.querySelector('.title')?.textContent ?? '',
			};
			if (matches(note, filter)) found.push(row);
			else row.hidden = true;
		}
		for (const button of buttons) {
			button.setAttribute('aria-pressed', String(tagOf(button) === filter.tag));
		}
		token.hidden = filter.tag === null;
		token.textContent = `tag:${filter.tag ?? ''} ×`;
		empty.hidden = found.length > 0;

		const { page, pages } = showPage(pager, found, wanted);
		status.textContent =
			`${found.length.toString()} ${found.length === 1 ? 'note' : 'notes'}` +
			(pages > 1 ? `, page ${page.toString()} of ${pages.toString()}` : '');
	};

	const update = () => {
		// A new search starts on the first page. The URL goes first, because the
		// pager's links are built from it.
		const search = writePage(writeFilter(location.search, filter), 1);
		history.replaceState(history.state, '', location.pathname + search);
		render(1);
	};

	input.addEventListener('input', () => {
		filter.query = input.value;
		update();
	});
	input.addEventListener('keydown', ({ key }) => {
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
	for (const button of buttons) {
		button.addEventListener('click', () => {
			filter.tag = tagOf(button);
			update();
		});
	}

	input.value = filter.query;
	render(readPage(location.search));
};
