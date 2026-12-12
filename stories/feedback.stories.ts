import type { Meta, StoryObj } from '@storybook/html-vite';

export default { title: 'Feedback' } satisfies Meta;

// Full class names: Tailwind only generates classes it finds as literal strings.
const badges = [
	'badge-neutral',
	'badge-accent',
	'badge-success',
	'badge-warning',
	'badge-danger'
];
const alerts = ['alert-info', 'alert-success', 'alert-warning', 'alert-danger'];

export const Badges: StoryObj = {
	render: () => `
<div class="flex flex-wrap items-center gap-2">
	${badges.map((b) => `<span class="badge ${b}">${b}</span>`).join('')}
	<span class="tag">tag</span>
</div>`
};

export const Alerts: StoryObj = {
	render: () => `
<div class="flex max-w-lg flex-col gap-3">
	${alerts.map((a) => `<div class="alert ${a}">${a}: Meldungstext</div>`).join('')}
</div>`
};

export const EmptyAndLoading: StoryObj = {
	render: () => `
<div class="grid gap-4 md:grid-cols-2">
	<div class="card"><p class="empty-state">empty-state: Noch keine Belege</p></div>
	<div class="empty-card">empty-card: Noch keine Händler</div>
	<div class="card flex flex-col gap-2">
		<div class="skeleton h-4 w-2/3"></div>
		<div class="skeleton h-4 w-1/2"></div>
	</div>
	<div class="card flex flex-col gap-2">
		<div class="progress"><div class="h-full bg-accent" style="width: 64%"></div></div>
		<p class="card-lede">progress 64%</p>
	</div>
</div>`
};
