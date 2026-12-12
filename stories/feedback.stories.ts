import type { Meta, StoryObj } from '@storybook/html-vite';
import { svg } from './icons.ts';

export default { title: 'Feedback' } satisfies Meta;

// Full class names: Tailwind only generates classes it finds as literal strings.
const badges = [
	['badge-neutral', '19 Tage'],
	['badge-accent', 'Admin'],
	['badge-success', 'gelesen'],
	['badge-warning', 'prüfen'],
	['badge-danger', 'nicht lesbar']
];

export const Badges: StoryObj = {
	render: () => `
<div class="card flex max-w-2xl flex-col gap-4">
	<div class="flex flex-wrap items-center gap-2">
		${badges.map(([b, label]) => `<span class="badge ${b}">${label}</span>`).join('')}
	</div>
	<p class="card-lede">badge-neutral · -accent · -success · -warning · -danger, auf einer Karte wie in den Apps</p>
	<div class="session-row" data-current><span class="icon-tile">${svg('laptop')}</span><div class="min-w-0"><p class="flex items-center gap-2 text-body text-text">Firefox, Linux <span class="tag">Aktuelle Sitzung</span></p><p class="card-lede">Zürich · jetzt aktiv</p></div></div>
	<p class="card-lede">tag: kleiner Akzent-Hinweis in einer Zeile</p>
</div>`
};

const alerts = [
	['alert-info', 'Hinweis', 'Der Filter „Händler“ gilt in diesem Tab nicht.'],
	['alert-success', 'Gespeichert', 'Die Karte wurde hinzugefügt.'],
	['alert-warning', 'Läuft bald ab', 'Der Gutschein ist noch 3 Tage gültig.'],
	['alert-danger', 'Fehler', 'Der Bon konnte nicht gelesen werden.']
];

export const Alerts: StoryObj = {
	render: () => `
<div class="flex max-w-lg flex-col gap-3">
	${alerts
		.map(
			([a, title, text]) => `
	<div class="alert ${a}">
		<div><p class="font-semibold">${title}</p><p class="font-normal">${text}</p></div>
	</div>`
		)
		.join('')}
</div>`
};

// Empty state in the form of savvy's EmptyState: icon, title, description,
// action, inside a list or a card; on its own in card card-flat.
const emptyContent = (title: string, text: string) => `
<span class="mb-3 text-text-faint">${svg('inbox', 'size-10')}</span>
<p class="font-medium text-text-ink2">${title}</p>
<p class="mt-1 max-w-sm">${text}</p>
<a class="link mt-4" href="#">PDFs hochladen</a>`;

export const EmptyAndLoading: StoryObj = {
	name: 'Empty and loading',
	render: () => `
<div class="grid items-start gap-4 md:grid-cols-2">
	<div class="card py-0"><div class="empty-state">${emptyContent('Noch keine Belege', 'empty-state: in einer Karte oder Liste.')}</div></div>
	<div class="card card-flat py-0"><div class="empty-state">${emptyContent('Noch keine Belege', 'card card-flat: Leerzustand allein, ohne Liste darum.')}</div></div>
	<div class="card flex flex-col gap-2">
		<p class="section-label">skeleton</p>
		<div class="skeleton h-4 w-2/3"></div>
		<div class="skeleton h-4 w-1/2"></div>
		<div class="skeleton h-4 w-3/4"></div>
	</div>
	<div class="card flex flex-col gap-2">
		<p class="section-label">progress</p>
		<div class="progress"><div class="h-full bg-accent" style="width: 64%"></div></div>
		<p class="card-lede">64% · die Füllung ist ein Kind mit bg-accent und Breite</p>
	</div>
</div>`
};
