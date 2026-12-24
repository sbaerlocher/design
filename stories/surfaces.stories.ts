import type { Meta, StoryObj } from '@storybook/html-vite';
import { svg } from './icons.ts';

export default { title: 'Surfaces' } satisfies Meta;

const cardBody = (title: string, lede: string) =>
	`<h2 class="card-heading mb-1.5">${title}</h2><p class="card-lede">${lede}</p>`;

export const Cards: StoryObj = {
	render: () => `
<div class="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-4">
	<div class="card">${cardBody('card', 'Erhöhte Kachel mit Schatten, für Dashboard und Listen.')}</div>
	<div class="card card-flat">${cardBody('card card-flat', 'Voller Rand, kein Schatten, für Formulare und Einstellungen.')}</div>
	<div class="card card-danger">
		${cardBody('card card-danger', 'Zerstörerischer Bereich, z. B. Konto löschen.')}
		<button class="btn btn-danger mt-4">Löschen</button>
	</div>
	<div class="card card-edge" style="--edge: #e2001a">${cardBody('card card-edge', 'Farbige Kante, Farbe über --edge aus der App (Händlerfarbe).')}</div>
	<div class="card">
		<div class="card-head"><h2 class="card-title">card-head</h2><button type="button" class="link-strong">Ansicht wechseln</button></div>
		<p class="card-lede">Titelzeile mit card-title links und Links oder Button rechts.</p>
	</div>
	<div class="card card-flat py-0 md:col-span-2 xl:col-span-4">
		<div class="empty-state">
			<p class="font-medium text-text-ink2">Noch keine Einträge</p>
			<p class="mt-1">card card-flat mit empty-state: die leere Karte, ohne eigenen Baustein.</p>
		</div>
	</div>
</div>`
};

export const Panel: StoryObj = {
	render: () => `
<div class="flex flex-col gap-6">
	<section class="panel">
		<div class="panel-head"><p class="panel-count">3 Einträge</p></div>
		<div class="toolbar px-7.5 pb-4.5">
			<label class="search-field">${svg('search', 'size-4 text-text-subtle')}<input class="search-input" placeholder="Name oder E-Mail" /></label>
			<button class="title-action relative">Filter<span class="dot-badge"></span></button>
		</div>
		<div class="data-table-fit border-t border-border-soft">
			<table class="data-table">
				<thead><tr><th>Name</th><th class="col-optional">E-Mail</th><th>Rolle</th><th class="text-right">Belege</th></tr></thead>
				<tbody>
					<tr><td>Anna Muster</td><td class="col-optional">anna@example.com</td><td><span class="badge badge-accent">Admin</span></td><td class="num">128</td></tr>
					<tr data-warn><td>Ben Beispiel</td><td class="col-optional">ben@example.com</td><td><span class="badge badge-warning">prüfen</span></td><td class="num">42</td></tr>
					<tr><td>Cleo Test</td><td class="col-optional">cleo@example.com</td><td><span class="badge badge-neutral">User</span></td><td class="num">7</td></tr>
				</tbody>
			</table>
		</div>
	</section>
	<section class="panel">
		<div class="panel-head"><p class="panel-count">0 Einträge</p></div>
		<p class="panel-empty">Noch keine Einträge</p>
	</section>
</div>`
};

export const Boxes: StoryObj = {
	render: () => `
<div class="grid max-w-3xl items-start gap-6 md:grid-cols-2">
	<div class="flex flex-col gap-4">
		<p class="section-label">inset-box</p>
		<div class="inset-box text-center font-mono text-lg font-semibold">4006381333931</div>
		<p class="section-label mt-4">dropdown</p>
		<div class="dropdown w-56 py-1">
			<a class="block px-4 py-2 text-body text-text hover:bg-surface-1" href="#">Teilen</a>
			<a class="block px-4 py-2 text-body text-text hover:bg-surface-1" href="#">Bearbeiten</a>
			<a class="block px-4 py-2 text-body text-danger-600 hover:bg-surface-1" href="#">Löschen</a>
		</div>
	</div>
	<div>
		<p class="section-label">modal</p>
		<div class="modal">
			<h2 class="mb-2 text-lg font-semibold text-danger-600">Karte wirklich löschen?</h2>
			<p class="text-base text-text-muted">Diese Aktion kann nicht rückgängig gemacht werden.</p>
			<div class="mt-6 flex justify-end gap-2.5">
				<button class="btn btn-ghost">Abbrechen</button>
				<button class="btn btn-danger">Löschen</button>
			</div>
		</div>
	</div>
</div>`
};

export const FilterPanel: StoryObj = {
	render: () => `
<div class="max-w-xs">
	<div class="filter-panel">
		<div class="filter-panel-head">
			<span class="filter-panel-title">Filter</span>
			<span class="count-pill">12</span>
		</div>
		<div class="filter-panel-body">
			<div class="filter-group">
				<p class="section-label">Typ</p>
				<div class="flex flex-wrap gap-2">
					<button class="chip" aria-pressed="true">Karten</button>
					<button class="chip" aria-pressed="false">Gutscheine</button>
				</div>
			</div>
			<div class="filter-group">
				<p class="section-label">Status</p>
				<div class="flex flex-wrap gap-2">
					<label class="chip"><input type="checkbox" checked />Aktiv</label>
					<label class="chip"><input type="checkbox" />Abgelaufen</label>
				</div>
			</div>
		</div>
	</div>
	<button class="title-action relative mt-4">Filter<span class="dot-badge"></span></button>
</div>`
};
