import type { Meta, StoryObj } from '@storybook/html-vite';
import * as desktop from './templates.stories.ts';

// The desktop templates at tablet width (834px): the same markup, the
// responsive blocks decide the layout. Switch the toolbar viewport to compare.
export default {
	title: 'Templates/Tablet',
	parameters: { layout: 'fullscreen' },
	globals: { viewport: { value: 'tablet', isRotated: false } }
} satisfies Meta;

export const Dashboard: StoryObj = { ...desktop.Dashboard };
export const Wallet: StoryObj = { ...desktop.ListWithFilter, name: 'Wallet' };
export const Detail: StoryObj = { ...desktop.Detail };
export const Settings: StoryObj = { ...desktop.Settings };
export const Table: StoryObj = { ...desktop.Table };
