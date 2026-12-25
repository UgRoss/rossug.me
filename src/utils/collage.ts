import { layout } from '../config';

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

/** Custom properties that Collage.astro places a piece with. */
export const pieceStyle = (
	{ phone, turn, wide }: Piece,
	/** When it appears, counted from 0. */
	order: number,
) => ({
	'--order': order.toString(),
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
	const width = Math.round((layout.content * wide.width) / 100);
	return {
		sizes: `(width >= ${layout.page.toString()}px) ${width.toString()}px, (width > ${layout.phone.toString()}px) ${wide.width.toString()}vw, ${phone.width.toString()}vw`,
		widths: [1, 1.5, 2].map((density) => Math.round(width * density)),
	};
};
