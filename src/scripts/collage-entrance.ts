/** How long a slow photo may hold the others back, in ms. */
const PATIENCE = 1500;

/**
 * Holds the entrance until every image is there, so no empty frames arrive.
 * Without this script the entrance just starts right away.
 */
export const initCollageEntrance = (collage: HTMLElement) => {
	const images = [...collage.querySelectorAll('img')];
	if (images.every(({ complete }) => complete)) return;

	collage.dataset.waiting = '';
	const loaded = images.map((image) =>
		image.decode().catch(() => {
			// A broken image must not hold back the rest.
		}),
	);
	const timeout = new Promise((resolve) => {
		setTimeout(resolve, PATIENCE);
	});
	void Promise.race([Promise.all(loaded), timeout]).then(() => {
		delete collage.dataset.waiting;
	});
};
