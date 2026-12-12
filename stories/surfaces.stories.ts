import type { Meta, StoryObj } from '@storybook/html-vite';

export default { title: 'Surfaces' } satisfies Meta;

export const Cards: StoryObj = {
	render: () => `
<div class="grid gap-4 md:grid-cols-3">
	<div class="card">
		<p class="card-title">card</p>
		<p class="card-lede">Erhöhte Kachel</p>
	</div>
	<div class="card card-flat">
		<h2 class="card-heading">card card-flat</h2>
		<p class="card-lede">Für Formulare und Einstellungen</p>
	</div>
	<div class="card card-danger">
		<h2 class="card-heading">card card-danger</h2>
		<p class="card-lede">Konto löschen</p>
		<button class="btn btn-danger mt-4">Löschen</button>
	</div>
</div>`
};

export const Panel: StoryObj = {
	render: () => `
<div class="panel">
	<div class="panel-head">
		<h2 class="card-title">Benutzer</h2>
		<span class="panel-count">3</span>
	</div>
	<div class="overflow-x-auto border-t border-border-soft">
		<table class="data-table">
			<thead><tr><th>Name</th><th>Rolle</th><th class="text-right">Belege</th></tr></thead>
			<tbody>
				<tr><td>Anna</td><td><span class="badge badge-accent">Admin</span></td><td class="num">128</td></tr>
				<tr><td>Ben</td><td><span class="badge badge-neutral">User</span></td><td class="num">42</td></tr>
				<tr><td>Cleo</td><td><span class="badge badge-neutral">User</span></td><td class="num">7</td></tr>
			</tbody>
		</table>
	</div>
</div>
<div class="panel mt-6"><p class="panel-empty">panel-empty: Noch keine Einträge</p></div>`
};

export const Boxes: StoryObj = {
	render: () => `
<div class="flex flex-col gap-4 max-w-md">
	<div class="inset-box font-mono">inset-box 4006381333931</div>
	<div class="dropdown flex flex-col">
		<a class="list-row" href="#">dropdown: Eintrag</a>
	</div>
	<div class="modal">
		<h2 class="card-heading">modal</h2>
		<p class="card-lede">Wirklich löschen?</p>
		<div class="mt-4 flex justify-end gap-2">
			<button class="btn btn-ghost">Abbrechen</button>
			<button class="btn btn-danger">Löschen</button>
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
				<p class="section-label">Kategorie</p>
				<div class="flex flex-wrap gap-2">
					<button class="chip" aria-pressed="true">Lebensmittel</button>
					<button class="chip" aria-pressed="false">Haushalt</button>
				</div>
			</div>
			<div class="filter-group">
				<p class="section-label">Laden</p>
				<div class="flex flex-wrap gap-2">
					<label class="chip"><input type="checkbox" checked />Migros</label>
					<label class="chip"><input type="checkbox" />Coop</label>
				</div>
			</div>
		</div>
	</div>
	<button class="title-action relative mt-4">Filter<span class="dot-badge"></span></button>
</div>`
};
