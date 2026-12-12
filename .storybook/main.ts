import type { StorybookConfig } from '@storybook/html-vite';
import tailwindcss from '@tailwindcss/vite';

const config: StorybookConfig = {
	framework: '@storybook/html-vite',
	stories: ['../stories/**/*.stories.ts'],
	core: {
		disableTelemetry: true,
		// served through dde's Traefik as design.test and its worktree subdomains
		allowedHosts: ['design.test', '.design.test']
	},
	viteFinal: (vite) => ({
		...vite,
		plugins: [...(vite.plugins ?? []), tailwindcss()]
	})
};

export default config;
