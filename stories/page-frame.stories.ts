import type { Meta, StoryObj } from '@storybook/html-vite';

export default {
	title: 'Page frame',
	parameters: { layout: 'fullscreen' }
} satisfies Meta;

const tile = (label: string, extra = '') =>
	`<div class="card ${extra}"><p class="card-title">${label}</p></div>`;

export const Page: StoryObj = {
	render: () => `
<main class="page">
	<div class="page-container">
		<div class="page-header">
			<div>
				<p class="eyebrow">Übersicht</p>
				<h1 class="page-title">Dashboard</h1>
			</div>
			<div class="page-actions">
				<button class="title-action">Exportieren</button>
				<button class="btn btn-primary">Neu</button>
			</div>
		</div>
		<p class="page-subtitle">Alle Belege im Dezember</p>
		<div class="layout-grid">${tile('Eins')}${tile('Zwei')}${tile('Drei')}</div>
	</div>
</main>`
};

export const CardGrid: StoryObj = {
	render: () => `
<div class="flex flex-col gap-8">
	<div class="card-grid">${tile('card-wide', 'card-wide')}${tile('card-tall', 'card-tall')}${tile('Kachel')}${tile('Kachel')}</div>
	<div class="card-grid card-grid-narrow">${tile('card-grid-narrow')}${tile('Kachel')}</div>
	<div class="card-grid card-grid-single">${tile('card-grid-single')}</div>
</div>`,
	parameters: { layout: 'padded' }
};

export const Layouts: StoryObj = {
	render: () => `
<div class="flex flex-col gap-8">
	<div class="layout-2-1">${tile('layout-2-1: Hauptbereich')}${tile('Seite')}</div>
	<div class="layout-aside">
		<div class="layout-main">${tile('layout-main')}</div>
		<aside class="layout-side">${tile('layout-side')}</aside>
	</div>
</div>`,
	parameters: { layout: 'padded' }
};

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
			<button class="icon-btn" aria-label="Mitteilungen">🔔</button>
			<button class="icon-btn" aria-label="Einstellungen">⚙</button>
		</div>
	</div>
</header>
<div class="page-container py-6 flex flex-col gap-4">
	<div class="tabs">
		<a class="tab" href="#" aria-current="page">Monat</a>
		<a class="tab" href="#">Jahr</a>
		<a class="tab" href="#">Alles</a>
	</div>
	<button class="icon-btn-sm" aria-label="Bearbeiten">✎</button>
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
