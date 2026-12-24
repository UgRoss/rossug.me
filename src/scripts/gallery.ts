// Scroll snapping does the sliding; this follows it and drives the buttons.
export const initGallery = (gallery: HTMLElement) => {
	const track = gallery.querySelector<HTMLElement>('.track');
	const caption = gallery.querySelector('.caption');
	const credit = gallery.querySelector<HTMLAnchorElement>('.credit a');
	const position = gallery.querySelector('.position');
	const [previous, next] = gallery.querySelectorAll('button');
	const slides = [...gallery.querySelectorAll('figure')];
	if (!track || !caption || !credit || !position || !previous || !next) return;

	const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
	let current = 0;

	const step = (by: number) => {
		track.scrollTo({
			behavior: calm.matches ? 'auto' : 'smooth',
			left: (current + by) * track.clientWidth,
		});
	};

	track.addEventListener('scroll', () => {
		const index = Math.round(track.scrollLeft / track.clientWidth);
		const slide = slides[index];
		if (index === current || !slide) return;
		current = index;
		caption.textContent = slide.dataset.caption ?? '';
		credit.textContent = slide.dataset.by ?? '';
		credit.href = slide.dataset.url ?? '';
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
