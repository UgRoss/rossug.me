import {
	satteri,
	satteriHeadingIdsPlugin,
	type SatteriResolvedOptions,
} from '@astrojs/markdown-satteri';

type HastPlugin = SatteriResolvedOptions['hastPlugins'][number];

/** Lets keyboards scroll a table that is wider than the screen. */
const scrollableTables: HastPlugin = {
	element: {
		filter: ['table'],
		visit(node, context) {
			context.wrapNode(node, {
				children: [],
				properties: {
					ariaLabel: 'Table',
					className: ['table'],
					role: 'group',
					tabIndex: 0,
				},
				tagName: 'div',
				type: 'element',
			});
		},
	},
	name: 'scrollable-tables',
};

/** Puts a link to itself next to each section heading. */
const headingLinks: HastPlugin = {
	element: {
		filter: ['h2', 'h3'],
		visit(node, context) {
			const { className, id } = node.properties;
			// Markdown adds a hidden heading above footnotes.
			if (typeof id !== 'string' || className) return;
			context.wrapNode(node, {
				children: [
					{
						children: [{ type: 'text', value: '#' }],
						properties: {
							ariaLabel: `Link to “${context.textContent(node)}”`,
							className: ['anchor'],
							href: `#${id}`,
						},
						tagName: 'a',
						type: 'element',
					},
				],
				properties: { className: ['heading'] },
				tagName: 'div',
				type: 'element',
			});
		},
	},
	name: 'heading-links',
};

export const markdownProcessor = satteri({
	// Astro adds the ids last, so headingLinks asks for them earlier.
	hastPlugins: [scrollableTables, satteriHeadingIdsPlugin(), headingLinks],
});
