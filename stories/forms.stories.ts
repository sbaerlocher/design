import type { Meta, StoryObj } from '@storybook/html-vite';
import { svg } from './icons.ts';

export default { title: 'Forms' } satisfies Meta;

export const Fields: StoryObj = {
	render: () => `
<form class="card card-flat flex max-w-md flex-col gap-4" onsubmit="return false">
	<div>
		<label class="label" for="f-name">Name</label>
		<input class="input" id="f-name" placeholder="Anna Muster" />
	</div>
	<div>
		<span class="label">E-Mail</span>
		<div class="readonly-field">anna@example.com</div>
		<p class="mt-1 text-body-sm text-text-subtle">readonly-field: Wert, den die App nicht ändern lässt</p>
	</div>
	<div>
		<label class="label" for="f-type">Typ</label>
		<select class="input control" id="f-type"><option>Kundenkarte</option><option>Gutschein</option></select>
	</div>
	<label class="flex items-center justify-between">
		<span class="text-body text-text">Mitteilungen per E-Mail</span>
		<input type="checkbox" class="switch" checked />
	</label>
	<label class="flex items-center justify-between">
		<span class="text-body text-text-subtle">Push (nicht verfügbar)</span>
		<input type="checkbox" class="switch" disabled />
	</label>
	<div class="mt-2 flex gap-2.5 border-t border-border-soft pt-5">
		<button class="btn btn-primary">Speichern</button>
		<button class="btn btn-ghost" type="button">Abbrechen</button>
	</div>
</form>`
};

export const SearchAndFilter: StoryObj = {
	name: 'Search and filter',
	render: () => `
<div class="flex max-w-2xl flex-col gap-4">
	<div class="toolbar">
		<label class="search-field">
			${svg('search', 'size-4 text-text-subtle')}
			<input class="search-input" placeholder="Name oder E-Mail" />
		</label>
		<button class="title-action relative">Filter<span class="dot-badge"></span></button>
	</div>
	<div class="flex flex-wrap gap-2">
		<button class="chip" aria-pressed="true">Karten</button>
		<button class="chip" aria-pressed="false">Gutscheine</button>
		<label class="chip"><input type="checkbox" checked />Aktiv</label>
		<label class="chip"><input type="checkbox" />Abgelaufen</label>
	</div>
	<p class="card-lede">toolbar: search-field und title-action gleich hoch (40px) · chip: aria-pressed oder eine angehakte Checkbox</p>
</div>`
};
