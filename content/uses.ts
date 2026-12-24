import desk from './images/desk.jpg';
import keyboard from './images/keyboard.jpg';
import shelf from './images/shelf.jpg';

export const photos = [
	{
		alt: 'Desk with a monitor showing code, a speaker, headphones, a mug, notebooks and a mechanical keyboard',
		by: 'Kevin Canlas',
		caption: 'The whole desk',
		src: desk,
		url: 'https://unsplash.com/photos/a-computer-desk-with-a-keyboard-mouse-and-monitor-ia7-T2bjDb4',
	},
	{
		alt: 'Grey compact mechanical keyboard with one orange key, next to a mouse on a black desk mat',
		by: 'Amjith S',
		caption: 'Keyboard and mouse',
		src: keyboard,
		url: 'https://unsplash.com/photos/a-computer-keyboard-and-mouse-on-a-desk-8PHIJoVF5m4',
	},
	{
		alt: 'Wooden shelves with cameras, lenses, boxes of slides and plants',
		by: 'Annie Spratt',
		caption: 'Back shelf',
		src: shelf,
		url: 'https://unsplash.com/photos/a-shelf-with-objects-on-it-segRI_HpkC4',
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
