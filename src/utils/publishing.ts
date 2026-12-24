interface Publishable {
	data: { date: Date; draft: boolean };
	id: string;
}

/** Newest first, without drafts unless they are asked for. */
export const publish = <T extends Publishable>(
	entries: readonly T[],
	showDrafts: boolean,
): T[] =>
	entries
		.filter(({ data }) => showDrafts || !data.draft)
		.sort(
			(a, b) =>
				b.data.date.getTime() - a.data.date.getTime() ||
				a.id.localeCompare(b.id),
		);

/** The entries around `index` in a newest-first list. */
export const neighbours = <T>(entries: readonly T[], index: number) => ({
	newer: index > 0 ? entries[index - 1] : undefined,
	older: entries[index + 1],
});
