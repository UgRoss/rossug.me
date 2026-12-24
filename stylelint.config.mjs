/** @type {import('stylelint').Config} */
export default {
	extends: ['stylelint-config-standard', 'stylelint-config-html/astro'],
	overrides: [
		{
			files: ['src/styles/tokens.css'],
			rules: {
				'color-no-hex': null,
			},
		},
		{
			files: ['**/*.astro'],
			rules: {
				// Astro's own way to reach slotted markup.
				'selector-pseudo-class-no-unknown': [
					true,
					{ ignorePseudoClasses: ['global'] },
				],
			},
		},
	],
	rules: {
		// Colours come from tokens.css.
		'color-no-hex': true,
		// Token names match the design system, which mixes camelCase and kebab-case.
		'custom-property-pattern': '^[a-z][a-zA-Z0-9]*(-[a-z0-9]+)*$',
		// Safari only knows this one with its prefix.
		'property-no-vendor-prefix': [
			true,
			{ ignoreProperties: ['-webkit-text-size-adjust'] },
		],
	},
};
