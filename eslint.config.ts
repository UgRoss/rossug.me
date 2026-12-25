import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import astro from 'eslint-plugin-astro';
import perfectionist from 'eslint-plugin-perfectionist';
import unusedImports from 'eslint-plugin-unused-imports';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
	{ ignores: ['dist', '.e2e', '.astro', '.wrangler'] },
	js.configs.recommended,
	{
		extends: [
			tseslint.configs.strictTypeChecked,
			tseslint.configs.stylisticTypeChecked,
		],
		files: ['**/*.ts', '**/*.astro'],
		languageOptions: {
			parserOptions: { extraFileExtensions: ['.astro'], projectService: true },
		},
	},
	astro.configs.recommended,
	astro.configs['jsx-a11y-strict'],
	{
		// The Astro parser has no projectService support, only project.
		files: ['**/*.astro'],
		languageOptions: {
			parserOptions: { project: true, projectService: false },
		},
		// Markup inside an expression has no type, so returning it looks unsafe.
		rules: {
			'@typescript-eslint/no-unsafe-return': 'off',
			// Scrollable groups need to be reachable by keyboard.
			'astro/jsx-a11y/no-noninteractive-tabindex': [
				'error',
				{ roles: ['group'], tags: [] },
			],
		},
	},
	perfectionist.configs['recommended-alphabetical'],
	{
		plugins: { 'unused-imports': unusedImports },
		rules: {
			'no-console': 'error',
			'unused-imports/no-unused-imports': 'error',
		},
	},
	{
		files: ['src/**/*.{ts,astro}'],
		ignores: ['src/utils/collections.ts'],
		rules: {
			'no-restricted-imports': [
				'error',
				{
					paths: [
						{
							importNames: ['getCollection', 'getEntry'],
							message: 'Use src/utils/collections.ts, which leaves out drafts.',
							name: 'astro:content',
						},
					],
				},
			],
		},
	},
	prettier,
);
