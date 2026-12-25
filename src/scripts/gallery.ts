// Scroll snapping does the sliding; this follows it and drives the buttons.
export const initGallery = (gallery: HTMLElement) => {
	const track = gallery.querySelector<HTMLElement>('.track');
	const caption = gallery.querySelector('.caption');
	const credit = gallery.querySelector<HTMLElement>('.credit');
	const author = credit?.querySelector('a');
	const position = gallery.querySelector('.position');
	const [previous, next] = gallery.querySelectorAll('button');
	const slides = [...gallery.querySelectorAll('figure')];
	if (
		!track ||
		!caption ||
		!credit ||
		!author ||
		!position ||
		!previous ||
		!next
	)
		return;

	const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
	let current = 0;
	// Where the buttons have sent it, which it may not have reached yet.
	let target = 0;

	const step = (by: number) => {
		target = Math.min(Math.max(target + by, 0), slides.length - 1);
		track.scrollTo({
			behavior: calm.matches ? 'auto' : 'smooth',
			left: target * track.clientWidth,
		});
	};

	let settled: number | undefined;
	track.addEventListener('scroll', () => {
		// A swipe moves it without the buttons. Safari only recently got scrollend.
		clearTimeout(settled);
		settled = window.setTimeout(() => {
			target = current;
		}, 150);

		const index = Math.round(track.scrollLeft / track.clientWidth);
		const slide = slides[index];
		if (index === current || !slide) return;
		current = index;
		caption.textContent = slide.dataset.caption ?? '';
		credit.hidden = !slide.dataset.by;
		author.textContent = slide.dataset.by ?? '';
		author.href = slide.dataset.url ?? '';
		position.textContent = `${(index + 1).toString()} / ${slides.length.toString()}`;
		previous.setAttribute('aria-disabled', String(index === 0));
		next.setAttribute('aria-disabled', String(index === slides.length - 1));
	});
	previous.addEventListener('click', () => {
		step(-1);
	});
	next.addEventListener('click', () => {
		step(1);
	});
};
