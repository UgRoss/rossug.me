import type { SvgComponent } from 'astro/types';

export interface Book {
	author: string;
	/** The main one only. */
	category: Category;
	/** Only books on the shelf need one. */
	drawing?: SvgComponent;
	/** Of the title and author, when they are not in English. */
	lang?: string;
	rating?: 1 | 2 | 3 | 4 | 5;
	title: string;
	/** When it was finished. */
	year: number;
}

type Category =
	| 'biography'
	| 'classics'
	| 'crime'
	| 'programming'
	| 'psychology'
	| 'self-help';

/** The latest books. Bookshelf.astro has a size and place for each of the four. */
export const onShelf = (books: Book[]) => books.slice(0, 4);

/** Groups books that are already in order, so the groups are too. */
export const byYear = (books: Book[]) =>
	[...Map.groupBy(books, ({ year }) => year)].map(([year, books]) => ({
		books,
		year,
	}));
