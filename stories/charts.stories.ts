import type { Meta, StoryObj } from '@storybook/html-vite';

export default { title: 'Charts' } satisfies Meta;

const bars = [
	['Lebensmittel', 82, '412.30'],
	['Haushalt mit sehr langem Namen', 41, '205.10'],
	['Freizeit', 12, '58.00']
] as const;

const bar = ([label, pct, value]: (typeof bars)[number], wide = '') => `
<div class="bar-row ${wide}">
	<span>${label}</span>
	<div class="progress"><div class="h-full bg-accent" style="width: ${pct}%"></div></div>
	<span class="num">${value}</span>
</div>`;

export const BarRows: StoryObj = {
	render: () => `
<div class="card flex max-w-xl flex-col gap-6">
	<div><p class="section-label">bar-row</p>${bars.map((b) => bar(b)).join('')}</div>
	<div><p class="section-label">bar-row bar-row-wide</p>${bars.map((b) => bar(b, 'bar-row-wide')).join('')}</div>
	<details class="disclosure">
		<summary><div class="bar-row"><span>Alle Kategorien</span><div class="progress"><div class="h-full bg-accent" style="width: 50%"></div></div><span class="num">99.00</span></div></summary>
		<div>${bars.map((b) => bar(b)).join('')}</div>
	</details>
</div>`
};

const days = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

export const Heatmap: StoryObj = {
	render: () => `
<div class="card">
	<div class="heatmap">
		${days
			.map(
				(day, d) =>
					`<span class="stat-label">${day}</span>` +
					Array.from(
						{ length: 12 },
						(_, h) =>
							`<div class="heatmap-cell" style="--heat: ${((d * 12 + h) * 37) % 100}%"></div>`
					).join('')
			)
			.join('')}
	</div>
	<p class="mt-4 flex items-center gap-2 card-lede">
		<span class="swatch bg-accent"></span>swatch bg-accent
		<span class="swatch bg-border-soft"></span>swatch bg-border-soft
	</p>
</div>`
};
