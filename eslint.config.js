import js from '@eslint/js';
import ts from 'typescript-eslint';
import globals from 'globals';

export default ts.config(
	{ ignores: ['node_modules/', 'coverage/', 'storybook-static/'] },
	js.configs.recommended,
	...ts.configs.recommended,
	{
		files: ['scripts/**', 'test/**', '.storybook/**', '*.{js,ts}'],
		languageOptions: { globals: globals.node }
	}
);
