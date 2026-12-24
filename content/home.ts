import erciyes from './images/erciyes.jpg';
import malaga from './images/malaga-room.jpg';
import keyboard from './images/stamps/keyboard.webp';
import plant from './images/stamps/plant.webp';
import pot from './images/stamps/pot.webp';
import racket from './images/stamps/racket.webp';
import snowboard from './images/stamps/snowboard.webp';
import taj from './images/taj-mahal.jpg';

// The heading and the note in the collage both show these.
export const greetings: { lang?: string; text: string }[] = [
	{ text: 'hello' },
	{ text: 'hola' },
	{ lang: 'uk', text: 'привіт' },
];

// The collage, from back to front: photos, then the note, then stamps. Within a
// list, later pieces cover earlier ones. `x` and `y` place a piece's top left
// corner and `width` sizes it, in % of the collage. `turn` is in degrees. When
// moving a piece, keep faces, captions and the note uncovered.
export const collage = {
	note: {
		lines: greetings,
		phone: { width: 28, x: 0, y: 62 },
		turn: -4,
		wide: { width: 21, x: 8, y: 62 },
	},
	photos: [
		{
			alt: 'Ross in the Taj Mahal gardens, with the red sandstone gate behind him',
			caption: 'Agra, India',
			phone: { width: 57, x: 1, y: 3 },
			src: taj,
			turn: -3,
			wide: { width: 52, x: 4, y: 3 },
		},
		{
			alt: 'Ross kicking up snow below a rocky mountain peak',
			caption: 'Erciyes, Turkey',
			// Clear of the cooking stamp.
			captionAlign: 'center' as const,
			phone: { width: 50, x: 27.5, y: 47 },
			src: erciyes,
			turn: 2,
			wide: { width: 45, x: 30.5, y: 46 },
		},
		{
			alt: 'Ross doing a handstand on a table in an upside-down room',
			caption: 'Málaga, Spain',
			phone: { width: 34, x: 64.5, y: 1 },
			src: malaga,
			turn: 4,
			wide: { width: 28, x: 65, y: 1 },
		},
	],
	// One per hobby. The intro names them, so they need no alt text.
	stamps: [
		{
			phone: { width: 20, x: -3, y: 29 },
			src: keyboard,
			turn: -9,
			wide: { width: 17, x: -1, y: 31 },
		},
		{
			phone: { width: 15, x: 85, y: 69.5 },
			src: snowboard,
			turn: 9,
			wide: { width: 13, x: 84, y: 62 },
		},
		{
			phone: { width: 14.5, x: 53, y: 14 },
			src: plant,
			turn: 6,
			wide: { width: 12.5, x: 53, y: 15 },
		},
		{
			phone: { width: 15, x: 74, y: 79 },
			src: racket,
			turn: -6,
			wide: { width: 13, x: 71, y: 71 },
		},
		{
			phone: { width: 15, x: 22, y: 83 },
			src: pot,
			turn: -8,
			wide: { width: 13, x: 26.5, y: 76 },
		},
	],
};
