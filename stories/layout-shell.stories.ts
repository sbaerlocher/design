import type { Meta, StoryObj } from '@storybook/html-vite';
import { svg } from './icons.ts';

export default {
	title: 'Layout/Shell',
	parameters: { layout: 'fullscreen' }
} satisfies Meta;

export const Navigation: StoryObj = {
	render: () => `
<header class="topnav">
	<div class="page-container topnav-row">
		<a class="topnav-brand" href="#">savvy</a>
		<nav class="flex scrollbar-none overflow-x-auto">
			<a class="nav-link" href="#" aria-current="page">Übersicht</a>
			<a class="nav-link" href="#">Belege</a>
			<a class="nav-link" href="#">Händler</a>
		</nav>
		<div class="flex items-center gap-2">
			<button class="icon-btn" aria-label="Mitteilungen">${svg('bell')}</button>
			<button class="icon-btn" aria-label="Einstellungen">${svg('settings')}</button>
		</div>
	</div>
</header>
<div class="page-container py-6 flex flex-col gap-4">
	<div class="tabs">
		<a class="tab" href="#" aria-current="page">Monat</a>
		<a class="tab" href="#">Jahr</a>
		<a class="tab" href="#">Alles</a>
	</div>
	<button class="icon-btn-sm" aria-label="Bearbeiten">${svg('pencil', 'size-4')}</button>
</div>`
};

export const Footer: StoryObj = {
	render: () => `
<footer class="footer">
	<div class="page-container">
		<div class="footer-grid">
			<div><p class="footer-heading">Produkt</p><a class="link-muted" href="#">Funktionen</a></div>
			<div><p class="footer-heading">Hilfe</p><a class="link-muted" href="#">Kontakt</a></div>
		</div>
		<div class="footer-bottom">© 2026</div>
	</div>
</footer>`
};
