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
		'2/3 Hauptbereich + 1/3 Seitenspalte: 1. Kind Hauptbereich, 2. Kind Seite · mit items-start wird jede Spalte so hoch wie ihr Inhalt',
		'Formular, Detail, Liste und Admin-Liste mit offenem Filter, Einstellungen · die einzige Aufteilung in Hauptbereich und Seite',
		`<div class="layout-2-1">${col('2/3 · Hauptbereich')}${col('1/3 · Seite')}</div>`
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
		'sift Statistik (Übersicht, Kategorien, Einkaufszeiten, Filialen), Filialseite',
		`<div class="card-grid">${col('card-wide · 2 Spalten', 'card-wide')}${col('card-tall · 2 Zeilen', 'card-tall')}${col('Kachel')}${col('Kachel')}</div>`
	)}
	${section(
		'card-wide-shrink',
		'2 Spalten in card-grid, 1 Spalte in card-grid-narrow: füllt die Zeile neben card-tall, ob der Filter zu oder offen ist',
		'sift Übersicht (Top-Kategorien), Einkaufszeiten (Wochentag)',
		`<div class="flex flex-col gap-6">${['', 'card-grid-narrow']
			.map(
				(grid) =>
					`<div class="card-grid ${grid}">${col('card-wide', 'card-wide')}${col('card-tall', 'card-tall')}${col('card-wide-shrink', 'card-wide-shrink')}</div>`
			)
			.join('')}</div>`
	)}
	${section(
		'card-grid card-grid-narrow',
		'2 Spalten, wenn der Filter offen ist und 1/3 belegt · card-wide füllt dann die ganze Zeile, schmale Karten rücken in Lücken nach',
		'sift Statistik mit offenem Filter, savvy Wallet mit offenem Filter',
		`<div class="card-grid card-grid-narrow">${col('card-wide · ganze Zeile', 'card-wide')}${col('Kachel')}${col('Kachel')}</div>`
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
