import type { ImageMetadata } from 'astro';

import desk from './images/desk.jpg';
import keyboard from './images/keyboard.jpg';
import shelf from './images/shelf.jpg';

// Leave `credit` out for your own photos.
export const photos: {
	alt: string;
	caption: string;
	credit?: { name: string; url: string };
	src: ImageMetadata;
}[] = [
	{
		alt: 'Desk with a monitor showing code, a speaker, headphones, a mug, notebooks and a mechanical keyboard',
		caption: 'The whole desk',
		credit: {
			name: 'Kevin Canlas',
			url: 'https://unsplash.com/photos/a-computer-desk-with-a-keyboard-mouse-and-monitor-ia7-T2bjDb4',
		},
		src: desk,
	},
	{
		alt: 'Grey compact mechanical keyboard with one orange key, next to a mouse on a black desk mat',
		caption: 'Keyboard and mouse',
		credit: {
			name: 'Amjith S',
			url: 'https://unsplash.com/photos/a-computer-keyboard-and-mouse-on-a-desk-8PHIJoVF5m4',
		},
		src: keyboard,
	},
	{
		alt: 'Wooden shelves with cameras, lenses, boxes of slides and plants',
		caption: 'Back shelf',
		credit: {
			name: 'Annie Spratt',
			url: 'https://unsplash.com/photos/a-shelf-with-objects-on-it-segRI_HpkC4',
		},
		src: shelf,
	},
];

export const hardware = [
	{ label: 'Keyboard', value: 'Split ortho, tactile switches' },
	{ label: 'Machine', value: 'M-series MacBook Pro' },
	{ label: 'Monitor', value: '32" 4K' },
	{ label: 'Mouse', value: 'Vertical ergonomic' },
	{ label: 'Desk', value: 'Sit-stand, rebuilt three times' },
];

export const software = [
	{ label: 'Editor', url: 'https://zed.dev', value: 'Zed' },
	{ label: 'Terminal', url: 'https://ghostty.org', value: 'Ghostty' },
	{ label: 'Shell', url: 'https://starship.rs', value: 'zsh + starship' },
	{ label: 'Browser', url: 'https://arc.net', value: 'Arc' },
	{ label: 'Notes', url: 'https://obsidian.md', value: 'Obsidian' },
];
