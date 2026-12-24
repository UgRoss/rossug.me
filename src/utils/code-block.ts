import type { ShikiTransformer } from 'shiki';

/**
 * Turns a fenced code block into the CodeBlock figure: a caption with a copy
 * button above the code. The caption is `title="..."` from the fence, or else
 * the language.
 */
export const codeBlock: ShikiTransformer = {
	line(node) {
		this.addClassToHast(node, 'ln');
	},
	name: 'code-block',
	root(root) {
		const meta = this.options.meta?.__raw ?? '';
		const caption = /title="([^"]+)"/.exec(meta)?.[1] ?? this.options.lang;

		Object.assign(this.pre.properties, {
			'aria-label': `${caption} code`,
			role: 'group',
		});
		root.children = [
			{
				children: [
					{
						children: [
							{
								children: [{ type: 'text', value: caption }],
								properties: {},
								tagName: 'span',
								type: 'element',
							},
							{
								children: [
									{
										children: [{ type: 'text', value: 'copy' }],
										properties: { 'aria-live': 'polite', class: 'label' },
										tagName: 'span',
										type: 'element',
									},
									{
										children: [{ type: 'text', value: ` ${caption} code` }],
										properties: { class: 'sr-only' },
										tagName: 'span',
										type: 'element',
									},
								],
								properties: { type: 'button' },
								tagName: 'button',
								type: 'element',
							},
						],
						properties: {},
						tagName: 'figcaption',
						type: 'element',
					},
					this.pre,
				],
				properties: { class: 'code-block' },
				tagName: 'figure',
				type: 'element',
			},
		];
	},
};
