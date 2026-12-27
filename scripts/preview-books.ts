// Draws every book drawing large, then at the size of the shelf, in both
// themes, so that a new one can be compared with the rest.
// Usage: pnpm books:preview [file.png]
import { globSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';

const folder = join(import.meta.dirname, '../content/images/books');
const out = process.argv[2] ?? join(tmpdir(), 'book-drawings.png');

const css = readFileSync(
	join(import.meta.dirname, '../src/styles/tokens.css'),
	'utf8',
);
const colors = (token: string) =>
	new RegExp(`--${token}: light-dark\\((#\\w+), (#\\w+)\\)`)
		.exec(css)
		?.slice(1) ?? [];
const inks = colors('ink');
const themes = colors('paper').map((paper, index) => ({
	ink: inks[index] ?? '',
	paper,
}));

const files = globSync('*.svg', { cwd: folder }).toSorted();
const cell = 200;

const place = (svg: string, x: number, y: number, size: number, ink: string) =>
	svg.replace(
		'<svg ',
		`<svg x="${x.toString()}" y="${y.toString()}" width="${size.toString()}" height="${size.toString()}" color="${ink}" `,
	);

const width = (cell * files.length).toString();
const rows = themes.map(({ ink, paper }, row) => {
	const top = row * (cell + 40);
	const drawings = files.map((file, column) => {
		const svg = readFileSync(join(folder, file), 'utf8');
		const left = column * cell;
		return (
			place(svg, left + 20, top + 10, 160, ink) +
			place(svg, left + 87, top + 192, 26, ink)
		);
	});
	return `<rect y="${top.toString()}" width="${width}" height="240" fill="${paper}"/>${drawings.join('')}`;
});

await sharp(
	Buffer.from(
		`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${(themes.length * 240).toString()}">${rows.join('')}</svg>`,
	),
	{ density: 144 },
)
	.png()
	.toFile(out);

process.stdout.write(`${files.join(', ')}\n${out}\n`);
