import type { Meta, StoryObj } from '@storybook/html-vite';

// Phone screens in the form of savvy's native views: iOS with liquid glass,
// Android with Material 3. Markup as in savvy, on platform.css and Tailwind;
// the frame stands in for the device, so the fixed bars sit absolute here.
export default {
	title: 'Templates/Phone',
	parameters: { layout: 'centered' }
} satisfies Meta;

const icon = (d: string, size = 'size-5') =>
	`<svg class="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

const I = {
	home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
	wallet: 'M3 7h18v12H3zM3 7l2-3h14l2 3M16 13h2',
	user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
	search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3',
	bell: 'M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0',
	plus: 'M12 5v14M5 12h14',
	chevron: 'M9 6l6 6-6 6',
	back: 'M15 6l-6 6 6 6',
	filter: 'M3 5h18l-7 8v6l-4 2v-8z',
	select: 'M9 11l3 3 8-8M20 12v7H4V5h11',
	card: 'M3 6h18v12H3zM3 10h18',
	export: 'M12 3v12M7 10l5 5 5-5M5 21h14',
	trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3'
};

const phone = (body: string) => `
<div class="relative h-[852px] w-[393px] overflow-hidden rounded-[2.75rem] border border-border bg-ground">
	${body}
</div>`;

const tiles = [
	['Kundenkarte', 'Treuekarte', '', '', '··-001', '', '#8a8378'],
	['Interdiscount', 'Interdiscount Card', '', '', '··-001', '', '#3fae8c'],
	[
		'Galaxus',
		'Galaxus Rewards',
		'CHF 30.00',
		'298 Tage',
		'··3456',
		'',
		'#8b5cf6'
	],
	[
		'Migros',
		'20% Sommerrabatt',
		'20%',
		'55 Tage',
		'··2026',
		'Mehrfach',
		'#f08a5d'
	]
];

const tile = (
	[name, id, amount, expiry, number, usage, edge]: string[],
	chrome: string,
	iconTile: string
) => `
<a class="relative flex flex-col gap-1 p-4 ${chrome}" style="border-left: 3px solid color-mix(in srgb, ${edge} 70%, transparent)" href="#">
	<div class="flex items-start gap-3">
		<span class="flex shrink-0 items-center justify-center ${iconTile}">${icon(I.card)}</span>
		<div class="min-w-0 flex-1">
			<p class="truncate font-semibold text-text">${name}</p>
			<p class="truncate text-sm text-text-subtle">${id}</p>
		</div>
		<div class="flex shrink-0 flex-col items-end gap-1">
			${amount ? `<p class="text-lg font-bold tabular-nums text-text">${amount}</p>` : ''}
			${expiry ? `<span class="badge badge-neutral">${expiry}</span>` : ''}
		</div>
	</div>
	<div class="flex items-center justify-between gap-2">
		<p class="font-mono text-xs text-text-faint">${number}</p>
		${usage ? `<span class="text-tag font-semibold tracking-wider text-text-faint uppercase">${usage}</span>` : ''}
	</div>
</a>`;

// ── iOS ──────────────────────────────────────────────────────────────────

const iosTabBar = (current: string) => `
<div class="mobile-nav mobile-nav-floating absolute inset-x-0 bottom-0 mx-2 flex items-center gap-2">
	<nav class="grid h-16 flex-1 grid-cols-3 rounded-full liquid-glass-surface">
		${[
			['Start', I.home],
			['Wallet', I.wallet],
			['Profil', I.user]
		]
			.map(
				([label, d]) => `
		<a class="relative flex flex-col items-center justify-center transition-colors ${label === current ? 'font-semibold text-accent' : 'text-text-muted'}" href="#">
			${label === current ? '<span class="liquid-glass-pill"></span>' : ''}
			${icon(d, 'size-6')}
			<span class="mt-1 text-tag leading-tight">${label}</span>
		</a>`
			)
			.join('')}
	</nav>
	<button class="flex size-16 shrink-0 items-center justify-center rounded-full text-text-muted liquid-glass-surface" aria-label="Suchen">${icon(I.search, 'size-6')}</button>
</div>`;

const iosIconButton = (d: string, label: string) =>
	`<button class="inline-flex size-11 items-center justify-center rounded-full text-accent" aria-label="${label}">${icon(d, 'size-6')}</button>`;

export const IosWallet: StoryObj = {
	name: 'iOS · Wallet',
	render: () =>
		phone(`
<main class="main-with-mobile-nav-floating main-ios-top h-full overflow-y-auto px-4 pt-4">
	<div class="mb-5 flex items-start justify-between gap-4">
		<div class="min-w-0">
			<p class="eyebrow">39 Einträge</p>
			<h1 class="truncate text-screen-title text-text">Wallet</h1>
		</div>
		<div class="flex shrink-0 items-center">${iosIconButton(I.bell, 'Mitteilungen')}${iosIconButton(I.plus, 'Neu')}</div>
	</div>
	<div class="mb-4 flex gap-0.5 rounded-md bg-tile-tint p-0.5">
		<button class="min-w-0 flex-1 truncate rounded-sm bg-surface py-1.75 text-center text-label font-medium text-text shadow-xs">Karten</button>
		<button class="min-w-0 flex-1 truncate rounded-sm py-1.75 text-center text-label font-medium text-text-muted">Gutscheine</button>
		<button class="min-w-0 flex-1 truncate rounded-sm py-1.75 text-center text-label font-medium text-text-muted">Geschenkkarten</button>
	</div>
	<div class="mb-3 flex gap-2">
		<button class="flex h-10 w-13 shrink-0 items-center justify-center rounded-lg border border-border-chip bg-surface text-text-muted" aria-label="Auswählen">${icon(I.select)}</button>
		<button class="flex h-10 w-13 shrink-0 items-center justify-center rounded-lg border border-border-chip bg-surface text-text-muted" aria-label="Filter">${icon(I.filter)}</button>
		<button class="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-border-chip bg-surface text-body-sm font-semibold text-text-muted">Barcode</button>
	</div>
	<div class="flex flex-col gap-3">
		${tiles.map((t) => tile(t, 'rounded-2xl border border-border bg-surface', 'size-9 rounded-lg bg-tile-tint text-text-subtle')).join('')}
	</div>
</main>
${iosTabBar('Wallet')}`)
};

const iosRow = (label: string, value: string, last = false) => `
<button class="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left ${last ? '' : 'border-b border-border-soft'}">
	<span class="text-[length:var(--text-code)] text-text">${label}</span>
	<span class="flex min-w-0 items-center gap-2 text-text-muted">
		<span class="truncate text-[length:var(--text-code)]">${value}</span>
		${icon(I.chevron, 'size-4 shrink-0 text-text-faint')}
	</span>
</button>`;

const iosActionRow = (
	label: string,
	d: string,
	tone: string,
	text: string,
	last = false
) => `
<button class="flex w-full items-center gap-3 px-4 py-3 text-left ${last ? '' : 'border-b border-border-soft'}">
	<span class="flex size-7 shrink-0 items-center justify-center rounded-md text-white ${tone}">${icon(d, 'size-4')}</span>
	<span class="flex-1 text-[length:var(--text-code)] ${text}">${label}</span>
	${icon(I.chevron, 'size-4 shrink-0 text-text-faint')}
</button>`;

export const IosSettings: StoryObj = {
	name: 'iOS · Einstellungen',
	render: () =>
		phone(`
<main class="main-with-mobile-nav-floating main-ios-top h-full overflow-y-auto px-4 pt-4">
	<div class="mb-5 flex items-start gap-[11px]">
		<button class="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-accent liquid-glass-surface" aria-label="Zurück">${icon(I.back)}</button>
		<div class="min-w-0">
			<p class="eyebrow">Anna Muster · Admin</p>
			<h1 class="truncate text-screen-title text-text">Einstellungen</h1>
		</div>
	</div>
	<p class="section-label px-4">Profil</p>
	<div class="mb-2 overflow-hidden rounded-inset bg-surface">
		${iosRow('Name', 'Anna Muster')}
		${iosRow('E-Mail-Adresse', 'anna@example.com', true)}
	</div>
	<p class="mb-5 px-4 text-body-sm text-text-subtle">Mitglied seit 5. November 2026 · E-Mail &amp; Passwort</p>
	<div class="mb-2 overflow-hidden rounded-inset bg-surface">
		${iosActionRow('Daten exportieren', I.export, 'bg-accent', 'text-text')}
		${iosActionRow('Konto löschen', I.trash, 'bg-danger-600', 'text-danger-600', true)}
	</div>
	<p class="px-4 text-body-sm text-text-subtle">Das Konto und alle Daten werden unwiderruflich gelöscht.</p>
</main>
${iosTabBar('Profil')}`)
};

// ── Android ──────────────────────────────────────────────────────────────

const androidNav = (current: string) => `
<nav class="mobile-nav absolute inset-x-0 bottom-0 border-t border-border-soft bg-surface-3">
	<div class="flex items-start px-1.5 pt-3 pb-4">
		${[
			['Start', I.home],
			['Wallet', I.wallet],
			['Profil', I.user]
		]
			.map(
				([label, d]) => `
		<a class="flex flex-1 flex-col items-center gap-1" href="#">
			<span class="flex h-8 w-16 items-center justify-center rounded-full ${label === current ? 'bg-m3-secondary-container text-m3-on-secondary-container' : 'text-text-subtle'}">${icon(d)}</span>
			<span class="text-body-sm leading-tight ${label === current ? 'font-semibold text-text' : 'font-medium text-text-subtle'}">${label}</span>
		</a>`
			)
			.join('')}
	</div>
</nav>
<button class="mobile-nav-fab-android absolute right-4 flex size-14 items-center justify-center rounded-m3-lg bg-accent text-white shadow-fab" aria-label="Neu">${icon(I.plus, 'size-7')}</button>`;

const androidIconButton = (d: string, label: string) =>
	`<button class="inline-flex size-11 items-center justify-center rounded-full text-text-muted" aria-label="${label}">${icon(d)}</button>`;

const chip = (label: string, extra: string, active = false) =>
	`<button class="inline-flex items-center gap-1.5 rounded-m3-sm border px-3.5 py-2 text-label whitespace-nowrap ${active ? 'border-transparent bg-m3-secondary-container text-m3-on-secondary-container' : 'border-border-chip text-text-muted'}">${label}${extra}</button>`;

export const AndroidWallet: StoryObj = {
	name: 'Android · Wallet',
	render: () =>
		phone(`
<main class="main-with-mobile-nav-android h-full overflow-y-auto px-4 pt-4">
	<div class="mb-5 flex items-start justify-between gap-4">
		<div class="min-w-0">
			<p class="eyebrow">39 Einträge</p>
			<h1 class="mt-0.5 truncate text-title text-text">Wallet</h1>
		</div>
		<div class="flex shrink-0 items-center gap-1">${androidIconButton(I.search, 'Suchen')}${androidIconButton(I.bell, 'Mitteilungen')}</div>
	</div>
	<div class="mb-3 flex scrollbar-none gap-2 overflow-x-auto">
		${chip('Karten', ' <span class="text-text-faint">14</span>', true)}
		${chip('Gutscheine', ' <span class="text-text-faint">14</span>')}
		${chip('Geschenkkarten', ' <span class="text-text-faint">11</span>')}
	</div>
	<div class="mb-4 flex gap-2">
		${chip('Auswählen', '')}${chip('Filter', '')}${chip('Barcode', '')}
	</div>
	<div class="flex flex-col gap-3">
		${tiles.map((t) => tile(t, 'rounded-m3-lg bg-m3-card', 'size-8.5 rounded-m3-sm bg-m3-secondary-container text-m3-on-secondary-container')).join('')}
	</div>
</main>
${androidNav('Wallet')}`)
};

const androidRow = (
	title: string,
	sub: string,
	lead: string,
	trail: string
) => `
<button class="flex w-full items-center gap-4 px-6 py-3 text-left active:bg-ground-active">
	${lead}
	<span class="min-w-0 flex-1">
		<span class="block text-subheading font-normal text-text">${title}</span>
		<span class="mt-px block text-label font-normal text-text-muted">${sub}</span>
	</span>
	${trail}
</button>`;

const androidIcon = (d: string, tone = 'bg-tile-tint text-text-muted') =>
	`<span class="flex size-10 shrink-0 items-center justify-center rounded-m3-full ${tone}">${icon(d, 'size-4.75')}</span>`;

export const AndroidSettings: StoryObj = {
	name: 'Android · Einstellungen',
	render: () =>
		phone(`
<main class="main-with-mobile-nav-android h-full overflow-y-auto pt-4">
	<div class="mb-5 flex items-center gap-2 px-4">
		<button class="-ml-1 inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-text-muted" aria-label="Zurück">${icon(I.back, 'size-6')}</button>
		<h1 class="truncate text-title text-text">Einstellungen</h1>
	</div>
	<h2 class="px-6 pt-2.5 pb-2 text-label text-accent">Profil</h2>
	${androidRow('Name', 'Anna Muster', '<span class="flex size-10 shrink-0 items-center justify-center rounded-m3-full bg-accent-100 text-subheading text-accent-850">AM</span>', icon(I.chevron, 'size-5 shrink-0 text-text-subtle'))}
	${androidRow('anna@example.com', 'Mitglied seit November 2026', androidIcon(I.bell), '<span class="inline-flex shrink-0 items-center rounded-m3-full bg-success-100 px-2.25 py-0.75 text-eyebrow text-success-800">Verifiziert</span>')}
	${androidRow('Daten exportieren', 'Alle deine Daten als Archiv', androidIcon(I.export), '')}
	${androidRow('<span class="text-danger-600">Konto löschen</span>', '<span class="text-danger-600">Unwiderruflich</span>', androidIcon(I.trash, 'bg-danger-50 text-danger-600'), '')}
</main>
${androidNav('Profil')}`)
};

// ── Forms ────────────────────────────────────────────────────────────────
// The shared form markup (label, input, btn) under the platform wrapper.

const fields = `
<div><label class="label" for="f-name">Name</label><input class="input" id="f-name" value="Bäckerei Muster" /></div>
<div><label class="label" for="f-number">Kartennummer</label><input class="input font-mono" id="f-number" value="4006381333931" /></div>`;

export const IosForm: StoryObj = {
	name: 'iOS · Formular und Menü',
	render: () =>
		phone(`
<main class="main-with-mobile-nav-floating h-full overflow-y-auto bg-[linear-gradient(160deg,var(--color-accent-100),var(--color-ground)_45%)] px-4 pt-4">
	<h1 class="mb-5 text-screen-title text-text">Karte bearbeiten</h1>
	<form class="ios-glass-form flex flex-col gap-4" onsubmit="return false">
		${fields}
		<div class="flex gap-2"><button class="btn btn-primary flex-1">Speichern</button><button class="btn btn-ghost flex-1" type="button">Abbrechen</button></div>
	</form>
	<div class="mt-8 w-60 overflow-hidden rounded-xl liquid-glass-menu">
		<button class="block w-full border-b border-border-soft px-4 py-3 text-left text-[length:var(--text-code)] text-text">Teilen</button>
		<button class="block w-full border-b border-border-soft px-4 py-3 text-left text-[length:var(--text-code)] text-text">Bearbeiten</button>
		<button class="block w-full px-4 py-3 text-left text-[length:var(--text-code)] text-danger-600">Löschen</button>
	</div>
	<div class="mt-6 rounded-inset p-4 liquid-glass-card">
		<p class="text-body-sm text-text-muted">liquid-glass-card: gruppierte Fläche auf Glas</p>
	</div>
</main>
${iosTabBar('Wallet')}`)
};

export const AndroidForm: StoryObj = {
	name: 'Android · Formulare',
	render: () =>
		phone(`
<main class="main-with-mobile-nav-android h-full overflow-y-auto px-4 pt-4">
	<h1 class="mb-5 text-title text-text">Karte bearbeiten</h1>
	<p class="section-label">Gefüllt (m3-filled-form)</p>
	<div class="m3-filled-form mb-8 rounded-m3-lg bg-m3-card p-4">
		<form class="flex flex-col gap-4" onsubmit="return false">${fields}</form>
	</div>
	<p class="section-label">Umrandet (m3-outlined-form)</p>
	<div class="m3-outlined-form flex flex-col gap-4 rounded-m3-xl bg-m3-surface-container p-5 shadow-m3-dialog">
		<div><label for="f-mail">E-Mail</label><input class="input w-full px-3.5" id="f-mail" placeholder="name@example.com" /></div>
		<label class="flex gap-3 text-body text-text"><input type="checkbox" checked />Darf bearbeiten</label>
		<label class="flex gap-3 text-body text-text"><input type="checkbox" />Darf teilen</label>
	</div>
</main>
${androidNav('Wallet')}`)
};
