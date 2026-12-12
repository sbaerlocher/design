import type { Meta, StoryObj } from '@storybook/html-vite';

// The grid system of savvy v2 and sift: one base grid of three columns from
// lg up, four page splits and one card grid. Each diagram shows the lg
// arrangement; below lg every grid stacks into one column.
export default {
	title: 'Layout/Grids',
	parameters: { layout: 'padded' }
} satisfies Meta;

const col = (label: string, extra = '') =>
	`<div class="flex min-h-20 items-center justify-center rounded-lg border border-dashed border-accent-400 bg-accent-50 p-4 text-label text-accent-800 ${extra}">${label}</div>`;

const section = (name: string, split: string, use: string, diagram: string) => `
<section class="flex flex-col gap-3">
	<div>
		<h2 class="card-heading mb-1 font-mono">${name}</h2>
		<p class="card-lede">${split}</p>
		<p class="card-lede">Verwendet: ${use}</p>
	</div>
	${diagram}
</section>`;

export const PageSplits: StoryObj = {
	name: 'Page splits',
	render: () => `
<div class="flex flex-col gap-12">
	<p class="card-lede">Grundraster: 3 Spalten ab lg (1024px), darunter 1 Spalte. Abstand 24px (gap-6). Inhalt höchstens 1280px breit (page-container).</p>
	${section(
		'layout-2-1',
		'2/3 Hauptbereich + 1/3 Seitenspalte · mit items-start wird jede Spalte so hoch wie ihr Inhalt',
		'savvy Formulare, Detailansicht, Liste mit offenem Filter · sift Upload, Import, Beleg, Produkt',
		`<div class="layout-2-1">${col('2/3 · Hauptbereich')}${col('1/3 · Seite')}</div>`
	)}
	${section(
		'layout-3-1',
		'3/4 Liste + 1/4 Filter (4 Spalten statt 3)',
		'savvy Admin-Listen mit offenem Filter',
		`<div class="layout-3-1">${col('3/4 · Liste')}${col('1/4 · Filter')}</div>`
	)}
	${section(
		'layout-aside › layout-main + layout-side',
		'Hauptbereich füllt den Rest + Seitenspalte fest 360px (w-90)',
		'savvy Profil, Sicherheit, Mitteilungen · sift Profil, Haushalt, Sicherheit',
		`<div class="layout-aside"><div class="layout-main">${col('flexibel · Hauptbereich')}</div><div class="layout-side">${col('360px · Seite')}</div></div>`
	)}
	${section(
		'layout-grid',
		'1/3 · 1/3 · 1/3, Kinder spannen mit lg:col-span-2 oder lg:col-span-3',
		'sift Seiten mit Filter: Inhalt 3/3, bei offenem Filter 2/3 + Filter 1/3',
		`<div class="layout-grid">${col('1/3')}${col('1/3')}${col('1/3')}</div>`
	)}
</div>`
};

export const CardGrid: StoryObj = {
	name: 'Card grid',
	render: () => `
<div class="flex flex-col gap-12">
	<p class="card-lede">Kacheln im Hauptbereich. Gleiche Spalten wie das Grundraster, Karten einer Zeile gleich hoch.</p>
	${section(
		'card-grid',
		'3 Spalten · card-wide spannt 2 Spalten, card-tall 2 Zeilen',
		'sift Statistik (Übersicht, Kategorien, Einkaufszeiten, Filialen), Händler-Detail',
		`<div class="card-grid">${col('card-wide · 2 Spalten', 'card-wide')}${col('card-tall · 2 Zeilen', 'card-tall')}${col('Kachel')}${col('Kachel')}</div>`
	)}
	${section(
		'card-grid card-grid-narrow',
		'2 Spalten, wenn der Filter offen ist und 1/3 belegt · card-wide spannt dann nur 1',
		'sift Statistik mit offenem Filter, savvy Wallet und Händler mit offenem Filter',
		`<div class="card-grid card-grid-narrow">${col('card-wide · jetzt 1 Spalte', 'card-wide')}${col('Kachel')}</div>`
	)}
	${section(
		'card-grid card-grid-single',
		'1 Spalte, wenn neben dem Filter nur eine breite Karte Platz hat',
		'sift Filialen-Karte und Personen-Tabelle mit offenem Filter',
		`<div class="card-grid card-grid-single">${col('card-wide · volle Breite', 'card-wide')}</div>`
	)}
	${section(
		'tile-grid',
		'1 → 2 Spalten ab sm → 3 ab xl · Abstand 12px, ab lg 18px',
		'savvy Dashboard (Favoriten)',
		`<div class="tile-grid">${col('Kachel')}${col('Kachel')}${col('Kachel')}</div>`
	)}
	${section(
		'footer-grid',
		'1 → 4 Spalten ab md · Abstand 32px',
		'Footer von savvy und sift',
		`<div class="footer-grid pt-0">${col('1/4')}${col('1/4')}${col('1/4')}${col('1/4')}</div>`
	)}
</div>`
};
