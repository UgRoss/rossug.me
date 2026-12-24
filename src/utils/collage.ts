export interface Piece {
	/** Up to 520px wide. */
	phone: Spot;
	/** Degrees, clockwise. */
	turn: number;
	wide: Spot;
}

/** Top left corner and width, in % of the collage. */
interface Spot {
	width: number;
	x: number;
	y: number;
}

// The widest the collage gets: --page-width minus a --gutter on each side.
const MAX_WIDTH = 700;

/** Custom properties that Collage.astro places a piece with. */
export const pieceStyle = ({ phone, turn, wide }: Piece) => ({
	'--phone-w': `${phone.width.toString()}%`,
	'--phone-x': `${phone.x.toString()}%`,
	'--phone-y': `${phone.y.toString()}%`,
	'--turn': `${turn.toString()}deg`,
	'--w': `${wide.width.toString()}%`,
	'--x': `${wide.x.toString()}%`,
	'--y': `${wide.y.toString()}%`,
});

/** Image props that match the size a piece is shown at. */
export const pieceImage = ({ phone, wide }: Piece) => {
	const width = Math.round((MAX_WIDTH * wide.width) / 100);
	return {
		sizes: `(width >= 780px) ${width.toString()}px, (width > 520px) ${wide.width.toString()}vw, ${phone.width.toString()}vw`,
		widths: [1, 1.5, 2].map((density) => Math.round(width * density)),
	};
};
