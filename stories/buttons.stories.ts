import type { Meta, StoryObj } from '@storybook/html-vite';
import { svg } from './icons.ts';

export default { title: 'Buttons' } satisfies Meta;

// Full class names: Tailwind only generates classes it finds as literal strings.
const tones = [
	['btn-primary', 'Speichern'],
	['btn-ghost', 'Abbrechen'],
	['btn-danger', 'Löschen']
];
const sizes = [
	['', 'btn'],
	['btn-sm', 'btn-sm'],
	['btn-xs', 'btn-xs']
];

export const Buttons: StoryObj = {
	render: () => `
<div class="card flex max-w-2xl flex-col gap-5">
	${sizes
		.map(
			([size, label]) => `
	<div class="flex flex-wrap items-center gap-3">
		<p class="w-24 font-mono text-xs text-text-faint">${label}</p>
		${tones.map(([tone, text]) => `<button class="btn ${tone} ${size}">${text}</button>`).join('')}
		<button class="btn btn-primary ${size}" disabled>Gesperrt</button>
	</div>`
		)
		.join('')}
	<p class="card-lede">btn setzt Form und Grösse, ein Ton (btn-primary, -ghost, -danger) die Farben. Ohne Ton kommt btn nicht vor.</p>
</div>`
};

export const TitleActions: StoryObj = {
	name: 'Title actions',
	render: () => `
<div class="flex max-w-3xl flex-col gap-6">
	<div class="flex flex-wrap items-center gap-2.5">
		<button class="title-action">Bearbeiten</button>
		<button class="title-action relative">Filter<span class="dot-badge"></span></button>
		<button class="title-action title-action-primary">Benutzer erstellen</button>
		<button class="title-action title-action-danger">Löschen</button>
	</div>
	<p class="card-lede">title-action: 42px im Seitenkopf · mit dot-badge bei aktivem Filter · -primary für die Hauptaktion · -danger zum Löschen. In einer toolbar 40px wie das Suchfeld.</p>
	<div class="flex items-center gap-2.5">
		<button class="icon-btn" aria-label="Mitteilungen">${svg('bell')}</button>
		<button class="icon-btn-sm" aria-label="Bearbeiten">${svg('pencil', 'size-4')}</button>
		<span class="card-lede">icon-btn (Navigation) · icon-btn-sm (in einer Zeile)</span>
	</div>
</div>`
};
