import { describe, expect, it } from 'vitest';

import { pieceImage, pieceStyle } from '@/utils/collage';

const piece = {
	phone: { width: 57, x: 1, y: 3 },
	turn: -3,
	wide: { width: 52, x: 4, y: 5 },
};

describe('pieceStyle()', () => {
	it('gives both positions and the order as custom properties', () => {
		expect(pieceStyle(piece, 2)).toEqual({
			'--order': '2',
			'--phone-w': '57%',
			'--phone-x': '1%',
			'--phone-y': '3%',
			'--turn': '-3deg',
			'--w': '52%',
			'--x': '4%',
			'--y': '5%',
		});
	});
});

describe('pieceImage()', () => {
	it('sizes the image from the share of the collage it takes up', () => {
		expect(pieceImage(piece)).toEqual({
			sizes: '(width >= 780px) 306px, (width > 520px) 44vw, 57vw',
			widths: [306, 459, 612],
		});
	});
});
