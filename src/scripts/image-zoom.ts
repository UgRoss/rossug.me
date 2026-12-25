import { fade } from './fade';

/** How far the page may scroll before an open image closes, in px. */
const SLACK = 40;

/** Opens the images that ProseImage links to in a dialog over the page. */
export const initImageZoom = (links: Iterable<HTMLAnchorElement>) => {
	const dialog = document.createElement('dialog');
	dialog.className = 'zoom-dialog';
	const large = document.createElement('img');
	const close = document.createElement('button');
	close.type = 'button';
	close.className = 'zoom-close';
	close.textContent = 'close';
	dialog.append(close, large);
	document.body.append(dialog);

	let small: HTMLImageElement | null = null;
	let openedAt = 0;

	// The browser grows one image into the other when both carry the name.
	const hand = (from: HTMLElement, to: HTMLElement) => {
		from.style.viewTransitionName = 'zoom';
		fade(() => {
			from.style.viewTransitionName = '';
			// Another click or scroll came first.
			if (dialog.open === (to === large)) return;
			to.style.viewTransitionName = 'zoom';
			if (to === large) dialog.showModal();
			else dialog.close();
		});
	};

	const open = (link: HTMLAnchorElement, image: HTMLImageElement) => {
		small = image;
		openedAt = window.scrollY;
		large.alt = image.alt;
		// Opens at the size of the large file, and shows the small one, which is
		// there already, until the large one has loaded.
		const { height = '1', width = '1' } = link.dataset;
		large.style.setProperty('--width', width);
		large.style.setProperty('--height', height);
		large.src = image.currentSrc;
		const sharp = new Image();
		sharp.src = link.href;
		void sharp.decode().then(
			() => {
				if (small === image) large.src = sharp.src;
			},
			() => {
				// The small one stays.
			},
		);
		hand(image, large);
	};

	const shut = () => {
		if (dialog.open && small) hand(large, small);
	};

	for (const link of links) {
		const image = link.querySelector('img');
		if (!image) continue;
		link.addEventListener('click', (event) => {
			// Leaves "open in a new tab" to the browser.
			if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
				return;
			event.preventDefault();
			if (!dialog.open) open(link, image);
		});
	}

	dialog.addEventListener('click', shut);
	// Escape, or Back on Android.
	dialog.addEventListener('cancel', (event) => {
		event.preventDefault();
		shut();
	});
	dialog.addEventListener('close', () => {
		// Names must be unique, and another image may be next.
		if (small) small.style.viewTransitionName = '';
		large.style.viewTransitionName = '';
	});
	// Scrolling on means done looking, unless it pans a pinched image.
	window.addEventListener(
		'scroll',
		() => {
			const moved = Math.abs(window.scrollY - openedAt) > SLACK;
			if (moved && (window.visualViewport?.scale ?? 1) === 1) shut();
		},
		{ passive: true },
	);
};
