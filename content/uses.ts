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
	{ label: 'Computer', value: 'MacBook Pro' },
	{ label: 'Monitor', value: 'Gigabyte 32″ 4K with KVM' },
	{ label: 'Monitor light', value: 'Xiaomi light bar' },
	{
		label: 'Current keyboard',
		url: 'https://github.com/UgRoss/zmk-sofle',
		value: 'Low-profile Sofle v2, silent tactile switches',
	},
	{ label: 'Mouse', value: 'Logitech MX Master 3 and an Apple trackpad' },
	{ label: 'Headphones', value: 'Sony XM5 at home, AirPods Pro elsewhere' },
	{ label: 'Desk', value: 'FlexiSpot E7 Pro with an IKEA tabletop' },
];

export const gaming = [
	{ label: 'Console', value: 'PS5' },
	{ label: 'Headset', value: 'SteelSeries Arctis Nova 5' },
];

export const software = [
	{ label: 'Editor', url: 'https://zed.dev', value: 'Zed' },
	{ label: 'Terminal', url: 'https://ghostty.org', value: 'Ghostty' },
	{ label: 'Shell', url: 'https://starship.rs', value: 'zsh + starship' },
	{ label: 'Browser', value: 'Safari every day, Chrome for development' },
	{ label: 'Launcher', url: 'https://www.raycast.com', value: 'Raycast' },
	{ label: 'Mouseless', url: 'https://www.homerow.app', value: 'Homerow' },
	{ label: 'Notes', url: 'https://obsidian.md', value: 'Obsidian' },
	{
		label: 'To-dos',
		url: 'https://culturedcode.com/things/',
		value: 'Things 3',
	},
	{ label: 'Passwords', url: 'https://bitwarden.com', value: 'Bitwarden' },
];
