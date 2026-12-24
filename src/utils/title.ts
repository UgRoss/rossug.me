/** Splits a title so that `backticked` words can be shown as code. */
export const titleParts = (title: string) =>
	title
		.split('`')
		.map((text, index) => ({ code: index % 2 === 1, text }))
		.filter(({ text }) => text !== '');

export const plainTitle = (title: string) => title.replaceAll('`', '');
