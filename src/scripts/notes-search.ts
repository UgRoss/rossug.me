import { matches, readFilter, writeFilter } from './notes-filter';

export const initNotesSearch = (root: HTMLElement) => {
	const input = root.querySelector<HTMLInputElement>('input');
	const token = root.querySelector<HTMLElement>('.token');
	const status = root.querySelector('[role="status"]');
	const empty = root.querySelector<HTMLElement>('.empty');
	if (!input || !token || !status || !empty) return;

	const buttons = [...root.querySelectorAll<HTMLElement>('.filter')];
	const rows = [...root.querySelectorAll<HTMLElement>('[data-tag]')];
	const tagOf = (button: HTMLElement) => button.dataset.filter ?? null;
	const tags = buttons.map(tagOf).filter((tag) => tag !== null);

	const filter = readFilter(location.search, tags);

	const render = () => {
		let shown = 0;
		for (const row of rows) {
			const note = {
				tag: row.dataset.tag ?? '',
				title: row.querySelector('.title')?.textContent ?? '',
			};
			row.hidden = !matches(note, filter);
			if (!row.hidden) shown += 1;
		}
		for (const button of buttons) {
			button.setAttribute('aria-pressed', String(tagOf(button) === filter.tag));
		}
		token.hidden = filter.tag === null;
		token.textContent = `tag:${filter.tag ?? ''} ×`;
		empty.hidden = shown > 0;
		status.textContent = `${shown.toString()} ${shown === 1 ? 'note' : 'notes'} shown`;
	};

	const update = () => {
		render();
		history.replaceState(
			history.state,
			'',
			location.pathname + writeFilter(location.search, filter),
		);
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
	if (filter.query || filter.tag !== null) render();
};
