import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import astro from 'eslint-plugin-astro';
import perfectionist from 'eslint-plugin-perfectionist';
import unusedImports from 'eslint-plugin-unused-imports';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
	{ ignores: ['dist', '.astro', '.cloudflare'] },
	js.configs.recommended,
	{
		extends: [
			tseslint.configs.strictTypeChecked,
			tseslint.configs.stylisticTypeChecked,
		],
		files: ['**/*.ts'],
		languageOptions: { parserOptions: { projectService: true } },
	},
	astro.configs.recommended,
	astro.configs['jsx-a11y-strict'],
	perfectionist.configs['recommended-alphabetical'],
	{
		plugins: { 'unused-imports': unusedImports },
		rules: {
			'no-console': 'error',
			'unused-imports/no-unused-imports': 'error',
		},
	},
	prettier,
);
