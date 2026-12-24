/** @type {import('stylelint').Config} */
export default {
	extends: ['stylelint-config-standard', 'stylelint-config-html/astro'],
	overrides: [
		{
			files: ['src/styles/tokens.css'],
			rules: {
				'color-no-hex': null,
				// Token names match the design system, which uses camelCase.
				'custom-property-pattern': null,
			},
		},
	],
	rules: {
		// Colours come from tokens.css.
		'color-no-hex': true,
	},
};
