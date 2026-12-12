import type { Meta, StoryObj } from '@storybook/html-vite';

// The charts sift draws with plain blocks: bar rows, stacked bars with a
// legend, a heatmap and sparklines in a table. No chart library.
export default { title: 'Charts' } satisfies Meta;

const bars: [string, number, string][] = [
	['Lebensmittel', 82, '412.30'],
	['Haushalt mit sehr langem Namen', 41, '205.10'],
	['Freizeit', 12, '58.00']
];

const bar = ([label, pct, value]: [string, number, string], wide = '') => `
<div class="bar-row ${wide}">
	<span>${label}</span>
	<div class="progress"><div class="bg-accent" style="width: ${pct}%"></div></div>
	<span class="num">${value}</span>
</div>`;

export const BarRows: StoryObj = {
	name: 'Bar rows',
	render: () => `
<div class="card flex max-w-xl flex-col gap-6">
	<div><p class="section-label">bar-row · Beschriftung 5rem</p>${bars.map((b) => bar(b)).join('')}</div>
	<div><p class="section-label">bar-row bar-row-wide · Beschriftung bis 10rem</p>${bars.map((b) => bar(b, 'bar-row-wide')).join('')}</div>
	<div>
		<p class="section-label">in einer disclosure</p>
		<details class="disclosure" open>
			<summary>${bar(['Alle Kategorien', 100, '675.40'], 'bar-row-wide')}</summary>
			<div>${bars.map((b) => bar(b, 'bar-row-wide')).join('')}</div>
		</details>
	</div>
</div>`
};

// One colour per series: a bg utility on the segment, the same on the swatch.
const series = [
	['Laden Nord', 'bg-accent'],
	['Markt Süd', 'bg-warning-400'],
	['Drogerie West', 'bg-purple-400']
];

const stacked = (label: string, parts: number[], total: string) => `
<div class="bar-row">
	<span>${label}</span>
	<div class="progress">${parts.map((w, i) => `<div class="${series[i][1]}" style="width: ${w}%"></div>`).join('')}</div>
	<span class="num">${total}</span>
</div>`;

export const StackedBars: StoryObj = {
	name: 'Stacked bars',
	render: () => `
<div class="card flex max-w-xl flex-col gap-1">
	<h3 class="card-title mb-2">Ausgaben pro Monat</h3>
	${stacked('Oktober', [38, 20, 6], '612.05')}
	${stacked('November', [44, 14, 9], '674.55')}
	${stacked('Dezember', [6, 2, 1], '140.50')}
	<p class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-body-sm text-text-subtle">
		${series.map(([name, bg]) => `<span class="inline-flex items-center gap-1.5"><span class="swatch ${bg}"></span>${name}</span>`).join('')}
	</p>
	<p class="mt-1 text-body-sm text-text-subtle">progress mit mehreren Kindern; swatch in der Legende mit derselben Farbe.</p>
</div>`
};

const days = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const hours = Array.from({ length: 12 }, (_, i) => `${i + 8}`);

export const Heatmap: StoryObj = {
	render: () => `
<div class="card max-w-3xl">
	<h3 class="card-title mb-3">Wochentag × Uhrzeit</h3>
	<div class="heatmap">
		<span></span>${hours.map((h) => `<span class="text-tag text-text-faint">${h}</span>`).join('')}
		${days
			.map(
				(day, d) =>
					`<span class="text-body-sm text-text-muted">${day}</span>` +
					hours
						.map((_, h) => {
							const heat = ((d * 12 + h) * 37) % 100;
							return heat < 10
								? '<span class="heatmap-cell" data-empty></span>'
								: `<span class="heatmap-cell" style="--heat: ${heat}%"></span>`;
						})
						.join('')
			)
			.join('')}
	</div>
	<p class="mt-3 text-body-sm text-text-subtle">--heat setzt die Stärke, mindestens 15% Akzent; leere Zellen tragen data-empty.</p>
</div>`
};

const products: [string, number[], string][] = [
	['Milch', [3, 5, 4, 6, 5, 7, 8, 6, 5, 7, 9, 8], '1.65'],
	['Brot', [6, 6, 7, 5, 6, 8, 7, 6, 7, 6, 5, 7], '3.20'],
	['Kaffee', [0, 1, 0, 2, 1, 0, 3, 1, 0, 2, 1, 4], '12.90']
];

export const Sparkline: StoryObj = {
	render: () => `
<section class="panel max-w-2xl">
	<div class="panel-head"><p class="panel-count">Käufe pro Monat</p></div>
	<div class="data-table-fit border-t border-border-soft">
		<table class="data-table">
			<thead><tr><th>Produkt</th><th>Verlauf</th><th class="text-right">Ø Preis</th></tr></thead>
			<tbody>${products
				.map(
					([name, months, price]) => `
				<tr>
					<td>${name}</td>
					<td><span class="sparkline">${months.map((n) => `<span style="height: ${(n / 9) * 100}%"></span>`).join('')}</span></td>
					<td class="num">${price}</td>
				</tr>`
				)
				.join('')}</tbody>
		</table>
	</div>
</section>`
};
