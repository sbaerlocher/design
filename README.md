# design

Gemeinsames Tailwind-v4-Theme für [savvy](https://github.com/sbaerlocher/savvy) und sift: warme Neutraltöne, Petrol-Akzent, Instrument Sans und IBM Plex Mono, heller und dunkler Modus.

## Einbinden

```sh
npm install --save-dev github:sbaerlocher/design#v0.7.0
```

```css
@import 'tailwindcss';
@import '@sbaerlocher/design/theme.css';
@import '@sbaerlocher/design/base.css';
@import '@sbaerlocher/design/components.css';
/* nur für Apps mit nativen Handy-Ansichten */
@import '@sbaerlocher/design/platform.css';
```

`base.css` setzt auf Tailwinds Preflight auf und bringt die Grundstile von savvy: Grund und Schrift auf `body`, stabile Scrollbar-Rinne und immer sichtbare Scrollbar, kein Tipp-Highlight, Zeiger auf Buttons, den Pfeil für jedes `<select>` und keinen eigenen Passwort-Knopf von Edge.

Die Schriften lädt jede App selbst, das Theme nennt nur die Familien. App-eigene Tokens (bei savvy z. B. Glass, Material 3, Giftcard) bleiben in der App und ergänzen das Theme mit einem eigenen `@theme`-Block.

## Bausteine

`components.css` bringt das Desktop-Layout von savvy als Tailwind-Utilities, in der Form der an die Mockups angeglichenen Seiten.

| Bereich            | Utilities                                                                                                                                                                                                                                                                                                                         |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Seitenrahmen       | `page`, `page-container`, `page-header`, `page-title`, `page-subtitle`, `page-actions`, `layout-grid` (1 → 3 Spalten), `card-grid` mit `card-wide`, `card-wide-shrink`, `card-tall`, `card-grid-narrow` und `card-grid-single` (Dashboard-Kacheln, gleich hohe Zeilen), `layout-2-1` (Hauptbereich 2/3 + Seite 1/3)               |
| Navigation         | `topnav`, `topnav-row`, `topnav-brand`, `nav-link`, `icon-btn`, `icon-btn-sm`, `tabs`, `tab`, `scrollbar-none`                                                                                                                                                                                                                    |
| Footer             | `footer`, `footer-grid`, `footer-heading`, `footer-bottom`                                                                                                                                                                                                                                                                        |
| Flächen            | `card` (erhöht) mit `card-flat` (Formulare), `card-danger` und `card-edge` (farbige linke Kante, Farbe über `--edge`), `panel`, `panel-head`, `panel-count`, `panel-empty`, `inset-box`, `dropdown`, `modal`                                                                                                                      |
| Text               | `eyebrow`, `back-link` (Zurück-Link im Eyebrow-Platz, ohne Grossbuchstaben), `section-label`, `card-head` (Titelzeile einer Karte: `card-title` links, Links oder Button rechts), `card-title`, `card-heading`, `card-lede`, `field-caption`                                                                                      |
| Kennzahlen, Listen | `stat-tile`, `stat-value`, `stat-label`, `tile-grid`, `icon-tile`, `thumb` mit `thumb-lg`, `avatar`, `list-row`, `session-row`, `num` (Betrag in Zelle oder Zeile)                                                                                                                                                                |
| Buttons            | `btn` mit `btn-sm`, `btn-xs`, `btn-primary`, `btn-ghost`, `btn-danger`; `title-action` mit `title-action-primary` und `title-action-danger`                                                                                                                                                                                       |
| Formulare          | `input`, `readonly-field`, `label`, `control`, `search-field`, `search-input`, `toolbar`, `chip`, `switch` (Schalter auf Checkbox)                                                                                                                                                                                                |
| Meldungen          | `tag`, `badge` mit `-neutral`, `-accent`, `-success`, `-warning`, `-danger`; `alert` mit `-info`, `-success`, `-warning`, `-danger`                                                                                                                                                                                               |
| Zustände           | `empty-state` (allein in `card card-flat`), `skeleton`, `progress`                                                                                                                                                                                                                                                                |
| Links              | `link`, `link-muted`, `link-strong`                                                                                                                                                                                                                                                                                               |
| Diagramme          | `heatmap` mit `heatmap-cell` (Farbe aus `--heat`), `bar-row` mit `bar-row-wide` (Beschriftung, `progress`-Spur, Wert), `swatch` (Farbfeld der Legende)                                                                                                                                                                            |
| Gruppen, Schritte  | `.disclosure` auf `<details>` (Chevron und Inhalt in `<summary>`, Inhalt eingerückt an einer Führungslinie, `data-selected` hebt hervor), `.steps` auf `<ol>` (nummerierte Kreise)                                                                                                                                                |
| Tabellen           | `.data-table` auf dem `<table>`, immer in einem `panel`, mit `.data-table-wrap` (Zellen umbrechen), `data-warn` auf einer Zeile (Warnfarbe und Kante), `.data-table-fit` als Scroll-Hülle (unter 56rem engere Zellen, `col-optional`-Spalten ausgeblendet), `.dl-list` auf dem `<dl>` (Layer `components`, gestalten ihre Kinder) |

Zustände hängen an Attributen statt an Klassen: `aria-current="page"` für den aktiven Nav-Link und Reiter, `aria-pressed` oder eine angehakte Checkbox im Chip, `data-active` für die hervorgehobene Listenzeile. Alle Bausteine nutzen nur Theme-Tokens und folgen damit dem dunklen Modus. Varianten wie `lg:card` funktionieren, und eine einzelne Utility daneben überschreibt den Baustein.

Massstab ist savvy: Ein Baustein kommt in der Form ins Paket, die savvy nutzt, und die Apps passen sich an. Domänen-Eigenes wie Gutschein-, Transfer- oder Scanner-Ansichten bleibt in der App; die nativen Handy-Ansichten stehen in `platform.css`.

## Handy und Tablet

`platform.css` bringt die nativen Handy-Ansichten von savvy: iOS mit Liquid Glass (`liquid-glass-surface`, `-card`, `-menu`, `-pill`) und Android mit Material 3 (Formskala `rounded-m3-*`, Tonflächen `bg-m3-*`, `shadow-fab`), dazu die Abstände der mobilen Navigation (`mobile-nav*`, `main-with-mobile-nav*`) und die Formular-Hüllen `.ios-glass-form`, `.m3-filled-form`, `.m3-outlined-form`. Welche Plattform gilt, entscheidet die App. Hell kommen die Werte von savvy, dunkel folgen sie den dunklen Flächen des Themes; `data-theme="light"` hält auch sie hell.

Storybook zeigt unter «Templates/Phone» Wallet und Einstellungen für iOS und Android, unter «Templates/Tablet» die Desktop-Vorlagen in 834px Breite.

## Dunkler Modus

Folgt `prefers-color-scheme`. Eine App, die nur hell sein soll, setzt `data-theme="light"` auf `<html>`; ohne das Attribut gilt der Systemmodus. Tailwinds `dark:`-Variante folgt derselben Regel, eine `dark:`-Klasse bleibt mit `data-theme="light"` also hell. Umgestellt sind die Flächen-, Text-, Rand- und Akzent-Tokens sowie die Status-Stufen 50, 100, 200, 600 und 800. Die übrigen Stufen behalten den hellen Wert.

## Prüfen

```sh
npm install
npm test
```

Der Test baut das Theme mit der Tailwind-CLI und prüft, dass Utilities und der dunkle Modus im Ergebnis stehen.

## Raster

Grundraster von savvy v2 und sift: 3 Spalten ab `lg`, darunter 1 Spalte, Abstand 24px, Inhalt höchstens 1280px. Storybook zeigt jedes Raster unter «Layout/Grids».

| Raster                         | Aufteilung ab `lg`                                                                      | Wofür                                                                                                                   |
| ------------------------------ | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `layout-2-1`                   | 2/3 + 1/3                                                                               | jede Seite mit Hauptbereich und Seitenspalte: Formular, Detail, Liste und Admin-Liste mit offenem Filter, Einstellungen |
| `layout-grid`                  | 1/3 · 1/3 · 1/3                                                                         | freie Spannen mit `lg:col-span-*`                                                                                       |
| `card-grid`                    | 3 Spalten, `card-wide` und `card-wide-shrink` 2 Spalten, `card-tall` 2 Zeilen           | Statistik-Kacheln                                                                                                       |
| `card-grid-narrow` / `-single` | 2 / 1 Spalte, `card-wide` ganze Zeile, `card-wide-shrink` 1 Spalte, `card-tall` 1 Zeile | `card-grid` bei offenem Filter                                                                                          |
| `tile-grid`                    | 1 → 2 ab `sm` → 3 ab `xl`                                                               | Favoriten-Kacheln                                                                                                       |
| `footer-grid`                  | 1 → 4 ab `md`                                                                           | Footer                                                                                                                  |

## Seitenvorlagen

Storybook zeigt unter «Templates» die Desktop-Seiten von savvy v2, nur aus den Bausteinen dieses Pakets gebaut. Eine neue App übernimmt das Markup der passenden Vorlage und ersetzt den Inhalt:

| Vorlage          | Gerüst                                                                                                                                                                                         |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| App-Rahmen       | `topnav` › `page-container topnav-row`, `main.page`, `footer` › `page-container`                                                                                                               |
| Dashboard        | `page-header` mit `stat-tile` in `page-actions`, darunter `tile-grid`                                                                                                                          |
| Liste mit Filter | `layout-2-1` › `card-grid card-grid-narrow` + `filter-panel`; ohne Filter nur `card-grid`                                                                                                      |
| Detail           | `layout-2-1 items-start` › Inhaltskarte + Spalte mit Karten                                                                                                                                    |
| Formular         | `layout-2-1` › `card card-flat` + Hinweiskarte                                                                                                                                                 |
| Einstellungen    | `tabs` in `page-actions`, `layout-2-1 items-start` › Hauptspalte + Seitenspalte                                                                                                                |
| Statistik        | `page-header` mit `stat-tile`, `card-grid` mit `card-wide` und `card-tall`, darin `bar-row` und `heatmap`; mit Filter `layout-2-1 items-start` › `card-grid card-grid-narrow` + `filter-panel` |
| Tabelle          | `page-header` mit `stat-tile`, `layout-2-1 items-start` › `panel` mit `data-table` + `filter-panel`                                                                                            |
| Admin-Liste      | `tabs`, `layout-2-1 items-start` › `panel` mit `toolbar` und `data-table` + `filter-panel`                                                                                                     |

Hauptbereich und Seitenspalte teilen sich immer über `layout-2-1`: 1. Kind Hauptbereich, 2. Kind Seite. Der Kopf ist immer `page-header` › `div.min-w-0` (`eyebrow`, `page-title`) + `page-actions`. Auf Detail- und Formularseiten steht statt des `eyebrow` ein `back-link`.

## Storybook

Alle Bausteine stehen als Stories unter `stories/`. Lokal läuft Storybook in [dde](https://github.com/whatwedo/dde) unter <https://design.test>:

```sh
dde project:up
```

Ohne dde geht es auch direkt mit `npm run storybook` (Port 6006). Den dunklen Modus schaltet das Betriebssystem oder die Browser-Devtools um; der Schalter «Theme» in der Toolbar setzt `data-theme="light"`.
