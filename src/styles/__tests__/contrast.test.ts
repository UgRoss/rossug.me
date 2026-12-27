import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

type Theme = 'dark' | 'light';

const css = readFileSync(new URL('../tokens.css', import.meta.url), 'utf8');

// WCAG 2.1 AA: 4.5:1 for text, 3:1 for the edges of controls and focus rings.
const TEXT = 4.5;
const BOUNDARY = 3;

function contrast(a: string, b: string): number {
	const [high = 0, low = 0] = [luminance(a), luminance(b)].sort(
		(x, y) => y - x,
	);
	return (high + 0.05) / (low + 0.05);
}

function hexLuminance(hex: string): number {
	const digits = hex.length === 4 ? hex.replace(/[0-9a-f]/g, '$&$&') : hex;
	const [r = 0, g = 0, b = 0] = [1, 3, 5].map((start) => {
		const c = parseInt(digits.slice(start, start + 2), 16) / 255;
		return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function luminance(color: string): number {
	if (/^#(?:[0-9a-f]{3}){1,2}$/.test(color)) return hexLuminance(color);
	const match = /^oklch\(([\d.]+)% ([\d.]+) ([\d.]+)deg\)$/.exec(color);
	if (!match) throw new Error(`Unsupported color: ${color}`);
	const [lightness = 0, chroma = 0, hue = 0] = match.slice(1).map(Number);
	return oklchLuminance(lightness / 100, chroma, hue);
}

/** OKLCH to linear sRGB (Björn Ottosson's matrices), clipped to the gamut. */
function oklchLuminance(lightness: number, chroma: number, hue: number) {
	const a = chroma * Math.cos((hue * Math.PI) / 180);
	const b = chroma * Math.sin((hue * Math.PI) / 180);
	const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
	const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
	const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
	const clip = (value: number) => Math.min(1, Math.max(0, value));
	return (
		0.2126 * clip(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s) +
		0.7152 * clip(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s) +
		0.0722 * clip(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)
	);
}

function token(name: string, theme: Theme): string {
	const color = String.raw`(#[0-9a-f]+|oklch\([^)]*\))`;
	const pair = new RegExp(
		String.raw`--${name}:\s*light-dark\(\s*${color},\s*${color}\s*\)`,
	).exec(css);
	const value = theme === 'light' ? pair?.[1] : pair?.[2];
	if (!value) throw new Error(`Missing light-dark() token: ${name}`);
	return value;
}

describe('contrast()', () => {
	it('matches known ratios', () => {
		expect(contrast('#fff', '#000000')).toBeCloseTo(21, 5);
		expect(contrast('oklch(100% 0 0deg)', '#000')).toBeCloseTo(21, 2);
		// oklch(62.796% 0.25768 29.234deg) is pure red.
		expect(contrast('oklch(62.796% 0.25768 29.234deg)', '#fff')).toBeCloseTo(
			contrast('#ff0000', '#fff'),
			2,
		);
	});
});

describe('fixed colours', () => {
	const fixed = (name: string) => {
		const value = new RegExp(`--${name}:\\s*(#[0-9a-f]+);`).exec(css)?.[1];
		if (!value) throw new Error(`Missing fixed token: ${name}`);
		return value;
	};

	it.each([
		['markFg', 'mark'],
		['printFg', 'print'],
		['noteFg', 'note'],
	])('%s text on %s meets AA', (text, background) => {
		expect(contrast(fixed(text), fixed(background))).toBeGreaterThanOrEqual(
			TEXT,
		);
	});
});

describe.each<Theme>(['light', 'dark'])('%s theme', (theme) => {
	const ratio = (a: string, b: string) =>
		contrast(token(a, theme), token(b, theme));

	it.each([
		['fg', 'bg'],
		['fg', 'surface'],
		['fg', 'bg2'],
		['fg', 'bg3'],
		['fgMuted', 'bg'],
		['fgMuted', 'surface'],
		['fgMuted', 'bg2'],
		['accent', 'bg'],
		['accent', 'surface'],
		['green', 'surface'],
		['ink', 'paper'],
	])('%s text on %s meets AA', (text, background) => {
		expect(ratio(text, background)).toBeGreaterThanOrEqual(TEXT);
	});

	it.each([
		['borderStrong', 'bg'],
		['borderStrong', 'surface'],
		['accent', 'bg'],
	])('%s edge on %s has 3:1', (edge, background) => {
		expect(ratio(edge, background)).toBeGreaterThanOrEqual(BOUNDARY);
	});
});
