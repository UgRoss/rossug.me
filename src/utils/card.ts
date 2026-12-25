import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';

import { pageColors } from '../scripts/theme';

export const CARD = { height: 630, width: 1200 };

// --fg, --fgMuted and --accent of the light theme. Satori cannot read oklch().
const colors = { accent: '#2350d0', fg: '#1f2328', fgMuted: '#575d68' };

const font = async (name: string, file: string, weight: 400 | 600) => ({
	data: await readFile(
		resolve(
			'node_modules/@fontsource',
			file.replace(/-(?:latin|cyr).*/, ''),
			'files',
			`${file}.woff`,
		),
	),
	name,
	style: 'normal' as const,
	weight,
});

const fonts = Promise.all([
	font('Mono', 'ibm-plex-mono-latin-600-normal', 600),
	font('Mono', 'ibm-plex-mono-latin-400-normal', 400),
	font('Mono Cyrillic', 'ibm-plex-mono-cyrillic-600-normal', 600),
	font('Sans', 'ibm-plex-sans-latin-400-normal', 400),
]);

const line = (text: string, style: Record<string, number | string>) => ({
	props: { children: text, style },
	type: 'div',
});

interface Card {
	/** Written like a code comment above the title, as on the pages. */
	kicker: string;
	subtitle: string;
	title: string;
}

/** Draws the picture that link previews show. */
export const renderCard = async ({ kicker, subtitle, title }: Card) => {
	const svg = await satori(
		{
			props: {
				children: [
					line(`// ${kicker}`, {
						color: colors.accent,
						fontFamily: 'Mono',
						fontSize: 32,
					}),
					line(title, {
						color: colors.fg,
						display: 'block',
						fontFamily: 'Mono, Mono Cyrillic',
						fontSize: title.length > 40 ? 60 : 80,
						fontWeight: 600,
						letterSpacing: '-0.01em',
						lineClamp: 4,
						lineHeight: 1.25,
						margin: '16px 0 28px',
					}),
					line(subtitle, {
						color: colors.fgMuted,
						fontFamily: 'Sans',
						fontSize: 36,
					}),
				],
				style: {
					backgroundColor: pageColors.light,
					boxSizing: 'border-box',
					display: 'flex',
					flexDirection: 'column',
					height: '100%',
					justifyContent: 'center',
					padding: '0 96px',
					width: '100%',
				},
			},
			type: 'div',
		},
		{ ...CARD, fonts: await fonts },
	);
	// A few flat colours, so a palette keeps the file small.
	return sharp(Buffer.from(svg)).png({ palette: true }).toBuffer();
};
