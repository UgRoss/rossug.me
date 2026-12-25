import { expect, it } from 'vitest';

import { plainTitle, titleParts } from '@/utils/title';

it('splits backticked words into code parts', () => {
	expect(titleParts('`satisfies` beats `as` here')).toEqual([
		{ code: true, text: 'satisfies' },
		{ code: false, text: ' beats ' },
		{ code: true, text: 'as' },
		{ code: false, text: ' here' },
	]);
});

it('strips backticks for places that take plain text', () => {
	expect(plainTitle('`satisfies` beats `as`')).toBe('satisfies beats as');
});
