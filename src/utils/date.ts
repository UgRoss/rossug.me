const month = new Intl.DateTimeFormat('en-US', {
	month: 'short',
	timeZone: 'UTC',
	year: 'numeric',
});

export const formatMonth = (date: Date) => month.format(date);

export const isoMonth = (date: Date) => date.toISOString().slice(0, 7);
