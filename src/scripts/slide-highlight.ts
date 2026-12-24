// One highlight per list slides to the hovered or focused row. SlideList.astro
// draws it from the custom properties set here.
export const initSlideHighlight = (list: HTMLElement) => {
	let current: HTMLElement | null = null;

	const rowOf = (target: EventTarget | null) =>
		target instanceof Element
			? target.closest<HTMLElement>('[data-row]')
			: null;

	const place = (row: HTMLElement) => {
		list.style.setProperty('--x', `${row.offsetLeft.toString()}px`);
		list.style.setProperty('--y', `${row.offsetTop.toString()}px`);
		list.style.setProperty('--w', `${row.offsetWidth.toString()}px`);
		list.style.setProperty('--h', `${row.offsetHeight.toString()}px`);
	};

	const show = (row: HTMLElement) => {
		// The first row appears in place instead of flying in.
		list.classList.toggle('no-glide', !list.classList.contains('is-on'));
		place(row);
		current = row;
		list.classList.add('is-on');
	};

	const leave = ({ relatedTarget }: FocusEvent | PointerEvent) => {
		if (relatedTarget instanceof Node && list.contains(relatedTarget)) return;
		list.classList.remove('is-on');
		current = null;
	};

	list.addEventListener('pointerover', ({ pointerType, target }) => {
		const row = rowOf(target);
		if (row && pointerType !== 'touch') show(row);
	});
	list.addEventListener('focusin', ({ target }) => {
		const row = rowOf(target);
		// A tap focuses too, and that must not stick.
		if (row?.matches(':focus-visible')) show(row);
	});
	list.addEventListener('pointerout', leave);
	list.addEventListener('focusout', leave);

	// Also covers rows that move because others were filtered out.
	new ResizeObserver(() => {
		if (current) place(current);
	}).observe(list);
};
