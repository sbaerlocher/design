import type { Meta, StoryObj } from '@storybook/html-vite';

export default { title: 'Content' } satisfies Meta;

export const Text: StoryObj = {
	render: () => `
<div class="flex flex-col gap-3">
	<p class="eyebrow">eyebrow</p>
	<h1 class="page-title">page-title</h1>
	<p class="page-subtitle">page-subtitle</p>
	<p class="section-label">section-label</p>
	<p class="card-title">card-title</p>
	<h2 class="card-heading">card-heading</h2>
	<p class="card-lede">card-lede</p>
	<p class="field-caption">field-caption</p>
	<p><a class="link" href="#">link</a> · <a class="link-muted" href="#">link-muted</a> · <a class="link-strong" href="#">link-strong</a></p>
</div>`
};

export const Stats: StoryObj = {
	render: () => `
<div class="flex flex-col gap-6">
	<div class="flex gap-3">
		<div class="stat-tile"><span class="stat-value">1'284.50</span><span class="stat-label">CHF</span></div>
		<div class="stat-tile"><span class="stat-value">42</span><span class="stat-label">Belege</span></div>
	</div>
	<div class="tile-grid">
		${['Migros', 'Coop', 'Denner']
			.map(
				(name) => `
		<div class="card flex items-center gap-3">
			<span class="icon-tile">🛒</span>
			<div><p class="card-title">${name}</p><p class="card-lede">icon-tile in tile-grid</p></div>
		</div>`
			)
			.join('')}
	</div>
</div>`
};

const thumb =
	"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'><rect width='10' height='10' fill='%235fa9b0'/></svg>";

export const Lists: StoryObj = {
	render: () => `
<div class="flex max-w-lg flex-col gap-2">
	<div class="list-row"><img class="thumb" src="${thumb}" alt="" />list-row mit thumb</div>
	<div class="list-row" data-active><img class="thumb thumb-lg" src="${thumb}" alt="" />list-row data-active, thumb-lg</div>
	<div class="list-row"><span class="avatar">SB</span>avatar</div>
	<div class="session-row" data-current><span class="icon-tile">💻</span><div class="min-w-0"><p class="flex items-center gap-2 text-body text-text">session-row data-current <span class="tag">Aktuelle Sitzung</span></p><p class="card-lede">Zürich · jetzt aktiv</p></div></div>
	<div class="session-row"><span class="icon-tile">📱</span><div class="min-w-0"><p class="text-body text-text">session-row</p><p class="card-lede">Bern · vor 2 Tagen</p></div></div>
</div>`
};

export const Tables: StoryObj = {
	render: () => `
<div class="flex flex-col gap-6">
	<div class="card">
		<p class="card-title mb-2">data-table data-table-flush</p>
		<table class="data-table data-table-flush">
			<thead><tr><th>Artikel</th><th class="text-right">Betrag</th></tr></thead>
			<tbody>
				<tr><td>Milch</td><td class="num">1.65</td></tr>
				<tr><td>Brot</td><td class="num">3.20</td></tr>
			</tbody>
		</table>
	</div>
	<div class="card max-w-sm">
		<p class="card-title mb-2">data-table data-table-wrap</p>
		<table class="data-table data-table-flush data-table-wrap">
			<tbody><tr><td>Ein sehr langer Artikelname, der umbricht statt die Tabelle zu verbreitern</td><td class="num">9.90</td></tr></tbody>
		</table>
	</div>
	<div class="card max-w-sm">
		<dl class="dl-list">
			<div><dt>Datum</dt><dd>12.12.2026</dd></div>
			<div><dt>Laden</dt><dd>Migros</dd></div>
			<div><dt>Total</dt><dd class="num">48.30</dd></div>
		</dl>
	</div>
</div>`
};

export const DisclosureAndSteps: StoryObj = {
	render: () => `
<div class="grid gap-6 md:grid-cols-2">
	<div class="card">
		<details class="disclosure" open><summary><span>Offene Gruppe</span></summary><p class="card-lede py-2">Inhalt</p></details>
		<details class="disclosure"><summary>Geschlossene Gruppe</summary><p class="card-lede py-2">Inhalt</p></details>
	</div>
	<div class="card">
		<ol class="steps">
			<li><span>Beleg fotografieren</span></li>
			<li><span>Positionen prüfen</span></li>
			<li><span>Speichern</span></li>
		</ol>
	</div>
</div>`
};
