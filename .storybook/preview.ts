/// <reference types="vite/client" />
import type { Preview } from '@storybook/html-vite';
import './preview.css';

const preview: Preview = {
	parameters: { layout: 'padded' },
	globalTypes: {
		theme: {
			description: 'Colour mode',
			toolbar: {
				title: 'Theme',
				icon: 'mirror',
				items: [
					{ value: 'system', title: 'System' },
					{ value: 'light', title: 'Light only (data-theme="light")' }
				]
			}
		}
	},
	initialGlobals: { theme: 'system' },
	decorators: [
		(story, { globals }) => {
			// ponytail: dark mode only follows prefers-color-scheme, so "dark" is the OS/devtools setting
			if (globals.theme === 'light') {
				document.documentElement.dataset.theme = 'light';
			} else {
				delete document.documentElement.dataset.theme;
			}
			return story();
		}
	]
};

export default preview;
