/// <reference types="vite/client" />
import type { Preview } from '@storybook/html-vite';
// Fonts self-hosted as in savvy, no request to an external font service.
import '@fontsource-variable/instrument-sans';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';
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
			// dark mode only follows prefers-color-scheme, so "dark" is the OS/devtools setting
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
