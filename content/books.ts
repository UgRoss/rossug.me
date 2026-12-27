import type { Book } from '@/utils/books';

import chemistry from './images/books/chemistry-of-death.svg';
import friends from './images/books/how-to-win-friends.svg';
import babylon from './images/books/richest-man-in-babylon.svg';
import bone from './images/books/written-in-bone.svg';

// Every finished book, the latest one first. The first four are on the shelf,
// and a test fails while one of them has no drawing. To add a book, ask Claude to
// run /add-book, or follow .claude/skills/add-book/SKILL.md.
export const books: Book[] = [
	{
		author: 'Simon Beckett',
		category: 'crime',
		drawing: chemistry,
		rating: 5,
		title: 'The Chemistry of Death',
		year: 2026,
	},
	{
		author: 'Simon Beckett',
		category: 'crime',
		drawing: bone,
		rating: 4,
		title: 'Written in Bone',
		year: 2026,
	},
	{
		author: 'George S. Clason',
		category: 'psychology',
		drawing: babylon,
		rating: 5,
		title: 'The Richest Man in Babylon',
		year: 2025,
	},
	{
		author: 'Dale Carnegie',
		category: 'self-help',
		drawing: friends,
		rating: 3,
		title: 'How to Win Friends and Influence People',
		year: 2024,
	},
	{
		author: 'Володимир Станчишин',
		category: 'psychology',
		lang: 'uk',
		rating: 5,
		title: 'Стіни в моїй голові',
		year: 2023,
	},
	{
		author: 'Robert C. Martin',
		category: 'programming',
		rating: 4,
		title: 'Clean Code',
		year: 2022,
	},
	{
		author: 'Robert C. Martin',
		category: 'programming',
		rating: 4,
		title: 'The Clean Coder',
		year: 2022,
	},
	{
		author: 'Thomas Harris',
		category: 'crime',
		rating: 5,
		title: 'The Silence of the Lambs',
		year: 2022,
	},
	{
		author: 'George Orwell',
		category: 'classics',
		rating: 4,
		title: 'Animal Farm',
		year: 2021,
	},
	{
		author: 'Daniel Keyes',
		category: 'biography',
		rating: 4,
		title: 'The Minds of Billy Milligan',
		year: 2021,
	},
	{
		author: 'Daniel Keyes',
		category: 'biography',
		rating: 4,
		title: 'The Milligan Wars',
		year: 2021,
	},
];
