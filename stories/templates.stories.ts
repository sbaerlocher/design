import type { Meta, StoryObj } from '@storybook/html-vite';
import { svg, type IconName } from './icons.ts';

// Page templates in the form of savvy v2's desktop pages, built only from
// the package's building blocks. Copy a template's markup into an app and
// swap in its own content.
export default {
	title: 'Templates/Desktop',
	parameters: { layout: 'fullscreen' }
} satisfies Meta;

type Page = 'dashboard' | 'wallet' | 'settings' | 'admin' | 'stats';

const shell = (current: Page, main: string) => `
<header class="topnav">
	<div class="page-container topnav-row">
		<div class="flex items-center gap-6">
			<a class="topnav-brand" href="#">savvy</a>
			<nav class="flex gap-1 self-stretch">
				<a class="nav-link" href="#" ${current === 'dashboard' ? 'aria-current="page"' : ''}>Start</a>
				<a class="nav-link" href="#" ${current === 'wallet' ? 'aria-current="page"' : ''}>Wallet</a>
				<a class="nav-link" href="#" ${current === 'settings' ? 'aria-current="page"' : ''}>Profil</a>
			</nav>
		</div>
		<div class="flex items-center gap-2.5">
			<label class="search-field w-64 flex-none">
				${svg('search', 'size-4 text-text-subtle')}
				<input class="search-input" placeholder="Suchen" />
			</label>
			<button class="icon-btn" aria-label="Mitteilungen">${svg('bell')}</button>
			<button class="btn btn-primary h-10 rounded-lg px-3.5 text-label font-semibold shadow-sm">Neu</button>
		</div>
	</div>
</header>
<main class="page">${main}</main>
<footer class="footer">
	<div class="page-container">
		<div class="footer-grid">
			<div><p class="text-lg font-bold text-text">savvy</p><p class="mt-3 text-sm leading-relaxed text-text-muted">Karten, Gutscheine und Geschenkkarten an einem Ort.</p></div>
			<div><p class="footer-heading">Konto</p><a class="link-muted" href="#">Einstellungen</a></div>
			<div><p class="footer-heading">Hilfe</p><a class="link-muted" href="#">Kontakt</a></div>
		</div>
		<div class="footer-bottom">© 2026</div>
	</div>
</footer>`;

const header = (eyebrow: string, title: string, actions = '') => `
<div class="page-header">
	<div class="min-w-0">
		${eyebrow.startsWith('<a') ? eyebrow : `<p class="eyebrow">${eyebrow}</p>`}
		<h1 class="page-title">${title}</h1>
	</div>
	${actions ? `<div class="page-actions">${actions}</div>` : ''}
</div>`;

// Wallet tiles in the form of savvy's ResourceTile: name and identifier on
// the left, amount and expiry pill on the right, masked number and usage
// marker below.
const resources = [
	['card', 'Bäckerei Muster', 'Kundenkarte', '', '', '··8670', ''],
	[
		'ticket',
		'Buchhandlung Beispiel',
		'Rabatt auf den Einkauf',
		'+500 Punkte',
		'19 Tage',
		'··0821',
		'Mehrfach'
	],
	[
		'gift',
		'Kaffee am Platz',
		'Geschenkkarte',
		'CHF 48.50',
		'298 Tage',
		'··OYSA',
		''
	],
	['card', 'Velowerkstatt', 'Treuekarte', '', '', '··3630', ''],
	[
		'ticket',
		'Blumen Muster',
		'auf das ganze Sortiment',
		'10%',
		'3 Tage',
		'··8131',
		'Mehrfach'
	],
	[
		'gift',
		'Kino Beispiel',
		'Geschenkkarte',
		'CHF 25.00',
		'1464 Tage',
		'··LCY9',
		''
	]
];

// Brand colour per merchant, set on the tile through --edge (card-edge).
const edges: Record<string, string> = {
	'Bäckerei Muster': '#c0392b',
	'Buchhandlung Beispiel': '#e67e22',
	'Kaffee am Platz': '#2d6a8f',
	Velowerkstatt: '#27ae60',
	'Blumen Muster': '#e67e22',
	'Kino Beispiel': '#2d6a8f'
};

const resourceCard = ([
	icon,
	name,
	id,
	amount,
	expiry,
	number,
	usage
]: string[]) => `
<a class="card card-edge flex flex-col gap-1 p-4" style="--edge: ${edges[name]}" href="#">
	<div class="flex items-start gap-3">
		<span class="icon-tile">${svg(icon as IconName)}</span>
		<div class="min-w-0 flex-1">
			<p class="truncate font-semibold text-text">${name}</p>
			<p class="truncate text-sm text-text-subtle">${id}</p>
		</div>
		<div class="flex shrink-0 flex-col items-end gap-1">
			${amount ? `<p class="text-lg font-bold tabular-nums text-text">${amount}</p>` : ''}
			${expiry ? `<span class="badge ${expiry.startsWith('3 ') ? 'badge-warning' : 'badge-neutral'}">${expiry}</span>` : ''}
		</div>
	</div>
	<div class="flex items-center justify-between gap-2">
		<p class="font-mono text-xs text-text-faint">${number}</p>
		${usage ? `<span class="text-tag font-semibold tracking-wider text-text-faint uppercase">${usage}</span>` : ''}
	</div>
</a>`;

const filterPanel = `
<aside class="filter-panel">
	<div class="filter-panel-head">
		<span class="filter-panel-title">Filter</span>
		<span class="count-pill">24</span>
	</div>
	<div class="filter-panel-body">
		<div class="filter-group">
			<p class="section-label">Typ</p>
			<div class="flex flex-wrap gap-2">
				<button class="chip" aria-pressed="true">Karten</button>
				<button class="chip" aria-pressed="false">Gutscheine</button>
				<button class="chip" aria-pressed="false">Geschenkkarten</button>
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
</aside>`;

const filterAction = `<button class="title-action relative">Filter<span class="dot-badge"></span></button>`;

export const Dashboard: StoryObj = {
	render: () =>
		shell(
			'dashboard',
			header(
				'Guten Morgen',
				'Übersicht',
				`<div class="stat-tile"><span class="stat-value">24</span><span class="stat-label">Einträge</span></div>
				<div class="stat-tile"><span class="stat-value">3</span><span class="stat-label">laufen ab</span></div>`
			) +
				`<p class="section-label">Favoriten</p>
				<div class="tile-grid">${resources.map(resourceCard).join('')}</div>`
		)
};

export const ListWithFilter: StoryObj = {
	name: 'List with filter',
	render: () =>
		shell(
			'wallet',
			header(
				'24 Einträge',
				'Wallet',
				`${filterAction}<button class="title-action">Auswählen</button><button class="title-action">Importieren</button>`
			) +
				`<div class="layout-2-1">
					<div class="card-grid card-grid-narrow">${resources.map(resourceCard).join('')}</div>
					${filterPanel}
				</div>`
		)
};

export const ListWithoutFilter: StoryObj = {
	name: 'List, filter closed',
	render: () =>
		shell(
			'wallet',
			header(
				'24 Einträge',
				'Wallet',
				`<button class="title-action">Filter</button><button class="title-action">Auswählen</button><button class="title-action">Importieren</button>`
			) + `<div class="card-grid">${resources.map(resourceCard).join('')}</div>`
		)
};

// Detail in the form of savvy's card detail: barcode card beside a column of
// action rows (title, lede, small button).
// savvy's transfer tone is an app token (savvy tokens.css), not part of the
// package; the template sets savvy's values inline to show the real look.
const transfer =
	'--row-border: #f0cdb4; --row-title: #6d2f10; --row-btn: #bd541d;';

const actionRow = (
	title: string,
	lede: string,
	button: string,
	tone: 'accent' | 'transfer' = 'accent'
) => `
<div class="flex items-center justify-between gap-3 rounded-2xl border bg-surface px-5 py-4 ${tone === 'transfer' ? 'border-(--row-border)' : 'border-border'}"${tone === 'transfer' ? ` style="${transfer}"` : ''}>
	<div class="min-w-0">
		<p class="text-subheading font-bold ${tone === 'transfer' ? 'text-(--row-title)' : 'text-text'}">${title}</p>
		<p class="mt-0.5 text-body-sm text-text-subtle">${lede}</p>
	</div>
	<button class="btn btn-xs whitespace-nowrap ${tone === 'transfer' ? 'bg-(--row-btn) text-on-accent' : 'btn-primary'}">${button}</button>
</div>`;

export const Detail: StoryObj = {
	render: () =>
		shell(
			'wallet',
			header(
				'<a class="back-link" href="#">← Zurück zur Übersicht</a>',
				'Bäckerei Muster',
				`<button class="title-action">Bearbeiten</button><button class="title-action title-action-danger">Löschen</button>`
			) +
				`<div class="layout-2-1 items-start">
					<div class="card card-flat card-edge flex flex-col gap-5" style="--edge: #c0392b">
						<div class="inset-box text-center font-mono text-lg font-semibold">4006381333931</div>
						<dl class="dl-list">
							<div><dt>Typ</dt><dd>Kundenkarte</dd></div>
							<div><dt>Gültig bis</dt><dd>31.12.2027</dd></div>
						</dl>
					</div>
					<div class="flex flex-col gap-4">
						${actionRow('Teilen', 'Mit anderen Savvy-Nutzern', '+ Hinzufügen')}
						${actionRow('Besitzerwechsel', 'Vollständig abgeben', '→ Übergeben', 'transfer')}
					</div>
				</div>`
		)
};

export const Form: StoryObj = {
	render: () =>
		shell(
			'wallet',
			header(
				'<a class="back-link" href="#">← Zurück zur Übersicht</a>',
				'Neue Karte'
			) +
				`<div class="layout-2-1">
					<form class="card card-flat flex flex-col gap-4" onsubmit="return false">
						<h2 class="card-heading">Angaben</h2>
						<div><label class="label" for="t-merchant">Händler</label><input class="input" id="t-merchant" placeholder="Händler wählen" /></div>
						<div><label class="label" for="t-number">Kartennummer</label><input class="input font-mono" id="t-number" /></div>
						<div class="mt-2 flex gap-2.5 border-t border-border-soft pt-5">
							<button class="btn btn-primary">Speichern</button>
							<button class="btn btn-ghost" type="button">Abbrechen</button>
						</div>
					</form>
					<div class="card card-flat self-start">
						<p class="card-title">Tipp</p>
						<p class="card-lede mt-1">Den Strichcode kannst du auch mit der Kamera erfassen.</p>
					</div>
				</div>`
		)
};

const settingsTabs = `<nav class="tabs">
	<a class="tab" href="#" aria-current="page">Profil</a>
	<a class="tab" href="#">Sicherheit</a>
	<a class="tab" href="#">Mitteilungen</a>
</nav>`;

export const Settings: StoryObj = {
	render: () =>
		shell(
			'settings',
			header('Konto', 'Einstellungen', settingsTabs) +
				`<div class="layout-2-1 items-start">
					<div class="flex flex-col gap-5">
						<div class="card card-flat flex flex-col gap-4">
							<h2 class="card-heading">Profil</h2>
							<div><label class="label" for="t-name">Name</label><input class="input" id="t-name" value="Anna Muster" /></div>
							<div><span class="label">E-Mail</span><div class="readonly-field">anna@example.com</div></div>
						</div>
						<div class="card card-flat">
							<h2 class="card-heading mb-1.5">Daten-Export</h2>
							<p class="mb-4 max-w-lg text-body text-text-muted">Alle Karten, Gutscheine und Geschenkkarten als JSON-Datei herunterladen.</p>
							<button class="btn btn-ghost">Exportieren</button>
						</div>
						<div class="card card-danger">
							<h2 class="card-heading mb-1.5">Konto löschen</h2>
							<p class="mb-4 max-w-lg text-body text-text-muted">Löscht das Konto und alle Daten endgültig.</p>
							<button class="btn btn-danger">Löschen</button>
						</div>
					</div>
					<aside class="flex flex-col gap-5">
						<div class="card card-flat flex flex-col gap-2">
							<p class="card-title">Sitzungen</p>
							<div class="session-row" data-current><span class="icon-tile">${svg('laptop')}</span><div class="min-w-0"><p class="flex items-center gap-2 text-body text-text">Firefox, Linux <span class="tag">Aktuelle Sitzung</span></p><p class="card-lede">Zürich · jetzt aktiv</p></div></div>
							<div class="session-row"><span class="icon-tile">${svg('phone')}</span><div class="min-w-0"><p class="text-body text-text">Safari, iPhone</p><p class="card-lede">Bern · vor 2 Tagen</p></div></div>
						</div>
					</aside>
				</div>`
		)
};

const users = [
	['Anna Muster', 'anna@example.com', 'badge-accent', 'Admin'],
	['Ben Beispiel', 'ben@example.com', 'badge-neutral', 'User'],
	['Cleo Test', 'cleo@example.com', 'badge-neutral', 'User']
];

export const AdminList: StoryObj = {
	name: 'Admin list',
	render: () =>
		shell(
			'admin',
			header(
				'Admin',
				'Benutzer',
				`<nav class="tabs"><a class="tab" href="#" aria-current="page">Benutzer</a><a class="tab" href="#">Händler</a><a class="tab" href="#">Protokoll</a></nav><button class="title-action title-action-primary">Benutzer erstellen</button>`
			) +
				`<div class="layout-2-1 items-start">
					<section class="panel">
						<div class="panel-head">
							<p class="panel-count">3 Einträge</p>
						</div>
						<div class="toolbar px-7.5 pb-4.5">
							<label class="search-field">${svg('search', 'size-4 text-text-subtle')}<input class="search-input" placeholder="Name oder E-Mail" /></label>
							${filterAction}
						</div>
						<div class="data-table-fit border-t border-border-soft">
							<table class="data-table">
								<thead><tr><th>Name</th><th>E-Mail</th><th>Rolle</th></tr></thead>
								<tbody>${users
									.map(
										([name, mail, badge, role]) =>
											`<tr><td>${name}</td><td>${mail}</td><td><span class="badge ${badge}">${role}</span></td></tr>`
									)
									.join('')}</tbody>
							</table>
						</div>
					</section>
					${filterPanel}
				</div>`
		)
};

const statTiles = (tiles: string[][]) =>
	`<div class="flex flex-wrap gap-2.5">${tiles
		.map(
			([value, label]) =>
				`<div class="stat-tile"><span class="stat-value">${value}</span><span class="stat-label">${label}</span></div>`
		)
		.join('')}</div>`;

const bar = (label: string, pct: number, value: string, wide = '') =>
	`<div class="bar-row ${wide}"><span>${label}</span><div class="progress"><div class="h-full bg-accent" style="width: ${pct}%"></div></div><span class="num">${value}</span></div>`;

const months: [string, number, string][] = [
	['Juli', 62, '412.30'],
	['August', 81, '538.90'],
	['September', 47, '311.40'],
	['Oktober', 70, '466.10'],
	['November', 92, '612.75'],
	['Dezember', 38, '254.20']
];

const days = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const hours = Array.from({ length: 12 }, (_, i) => `${i + 8}`);

// Statistics in the form of sift's overview and shopping-times views:
// card-wide spans two columns, card-tall two rows.
const statsCards = `
<div class="card card-wide">
	<h3 class="card-title mb-3">Ausgaben pro Monat</h3>
	${months.map(([m, pct, v]) => bar(m, pct, v)).join('')}
</div>
<div class="card">
	<h3 class="card-title mb-3">Top-Kategorien</h3>
	${bar('Lebensmittel', 54, '54 %', 'bar-row-wide')}
	${bar('Getränke', 18, '18 %', 'bar-row-wide')}
	${bar('Haushalt', 12, '12 %', 'bar-row-wide')}
	${bar('nicht zugeordnet', 9, '9 %', 'bar-row-wide')}
	<p class="mt-3"><a class="link-strong" href="#">Alle Kategorien →</a></p>
</div>
<div class="card card-wide">
	<h3 class="card-title mb-3">Wochentag × Uhrzeit</h3>
	<div class="heatmap">
		<span></span>${hours.map((h) => `<span class="text-tag text-text-faint">${h}</span>`).join('')}
		${days
			.map(
				(day, d) =>
					`<span class="text-body-sm text-text-muted">${day}</span>` +
					hours
						.map((_, h) =>
							((d * 12 + h) * 37) % 100 < 10
								? '<span class="heatmap-cell" data-empty></span>'
								: `<span class="heatmap-cell" style="--heat: ${((d * 12 + h) * 37) % 100}%"></span>`
						)
						.join('')
			)
			.join('')}
	</div>
</div>
<div class="card card-tall">
	<h3 class="card-title mb-3">Uhrzeit</h3>
	${hours.map((h, i) => bar(`${h} Uhr`, (i * 29) % 100, `${((i * 29) % 100) * 3}.00`)).join('')}
</div>
<div class="card card-wide-shrink">
	<h3 class="card-title mb-3">Wochentag</h3>
	${days.map((d, i) => bar(d, (i * 23 + 30) % 100, `${((i * 23 + 30) % 100) * 4}.00`)).join('')}
</div>`;

const statsHeader = header(
	'Ausgaben und Produkte',
	'Statistik',
	statTiles([
		['2’595.65', 'Ausgaben'],
		['84', 'Bons'],
		['30.90', 'Ø pro Bon']
	])
);

export const Statistics: StoryObj = {
	render: () =>
		shell('stats', statsHeader + `<div class="card-grid">${statsCards}</div>`)
};

export const StatisticsWithFilter: StoryObj = {
	name: 'Statistics with filter',
	render: () =>
		shell(
			'stats',
			statsHeader +
				`<div class="layout-2-1 items-start">
					<div class="card-grid card-grid-narrow">${statsCards}</div>
					${filterPanel}
				</div>`
		)
};

const receipts = [
	[
		'12.12.2026',
		'Laden Nord',
		'Bahnhof',
		'23',
		'',
		'84.30',
		'badge-success',
		'gelesen'
	],
	[
		'10.12.2026',
		'Markt Süd',
		'Zentrum',
		'8',
		'2',
		'21.15',
		'badge-warning',
		'prüfen'
	],
	[
		'07.12.2026',
		'Laden Nord',
		'Altstadt',
		'31',
		'',
		'112.60',
		'badge-success',
		'gelesen'
	],
	[
		'05.12.2026',
		'Drogerie West',
		'',
		'4',
		'',
		'18.90',
		'badge-neutral',
		'in Arbeit'
	],
	[
		'01.12.2026',
		'Markt Süd',
		'Zentrum',
		'0',
		'',
		'0.00',
		'badge-danger',
		'nicht lesbar'
	]
];

// A data list in a panel, in the form of sift's receipt list; a row that
// needs attention gets a warning edge.
const receiptTable = `
<div class="panel">
	<div class="data-table-fit">
		<table class="data-table">
			<thead><tr><th>Datum</th><th>Händler</th><th class="col-optional">Filiale</th><th class="col-optional text-right">Artikel</th><th class="text-right">Offen</th><th class="text-right whitespace-nowrap">Total CHF</th><th>Status</th></tr></thead>
			<tbody>${receipts
				.map(
					([date, shop, store, items, open, total, badge, status]) => `
				<tr${open ? ' data-warn' : ''}>
					<td><div class="flex items-center gap-3"><span class="icon-tile">${svg('receipt')}</span><a class="link" href="#">${date}</a></div></td>
					<td>${shop}</td>
					<td class="col-optional">${store ? `<a class="link" href="#">${store}</a>` : ''}</td>
					<td class="col-optional num">${items}</td>
					<td class="num">${open ? `<span class="badge badge-warning">${open}</span>` : ''}</td>
					<td class="num">${total}</td>
					<td><span class="badge ${badge}">${status}</span></td>
				</tr>`
				)
				.join('')}
			</tbody>
		</table>
	</div>
</div>`;

export const Table: StoryObj = {
	render: () =>
		shell(
			'stats',
			header(
				'Haushalt',
				'Bons',
				statTiles([
					['84', 'Bons'],
					['CHF 2’595.65', 'Total'],
					['1', 'Mit offenen Zeilen']
				])
			) +
				`<div class="layout-2-1 items-start">
					${receiptTable}
					${filterPanel}
				</div>`
		)
};
