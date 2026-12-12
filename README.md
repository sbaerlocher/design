# design

Gemeinsames Tailwind-v4-Theme für [savvy](https://github.com/sbaerlocher/savvy) und sift: warme Neutraltöne, Petrol-Akzent, Instrument Sans und IBM Plex Mono, heller und dunkler Modus.

## Einbinden

```sh
npm install --save-dev github:sbaerlocher/design#v0.5.0
```

```css
@import 'tailwindcss';
@import '@sbaerlocher/design/theme.css';
@import '@sbaerlocher/design/base.css';
@import '@sbaerlocher/design/components.css';
```

`base.css` setzt auf Tailwinds Preflight auf und bringt die Grundstile von savvy: Grund und Schrift auf `body`, stabile Scrollbar-Rinne und immer sichtbare Scrollbar, kein Tipp-Highlight, Zeiger auf Buttons, den Pfeil für jedes `<select>` und keinen eigenen Passwort-Knopf von Edge.

Die Schriften lädt jede App selbst, das Theme nennt nur die Familien. App-eigene Tokens (bei savvy z. B. Glass, Material 3, Giftcard) bleiben in der App und ergänzen das Theme mit einem eigenen `@theme`-Block.

## Bausteine

`components.css` bringt das Desktop-Layout von savvy als Tailwind-Utilities, in der Form der an die Mockups angeglichenen Seiten.

| Bereich            | Utilities                                                                                                                                                                                                                                                                                                                                    |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Seitenrahmen       | `page`, `page-container`, `page-header`, `page-title`, `page-subtitle`, `page-actions`, `layout-grid` (1 → 3 Spalten), `card-grid` mit `card-wide`, `card-tall`, `card-grid-narrow` und `card-grid-single` (Dashboard-Kacheln, gleich hohe Zeilen), `layout-2-1` (Hauptbereich über 2 Spalten), `layout-aside`, `layout-main`, `layout-side` |
| Navigation         | `topnav`, `topnav-row`, `topnav-brand`, `nav-link`, `icon-btn`, `icon-btn-sm`, `tabs`, `tab`, `scrollbar-none`                                                                                                                                                                                                                               |
| Footer             | `footer`, `footer-grid`, `footer-heading`, `footer-bottom`                                                                                                                                                                                                                                                                                   |
| Flächen            | `card` (erhöht) mit `card-flat` (Formulare) und `card-danger`, `panel`, `panel-head`, `panel-count`, `panel-empty`, `inset-box`, `dropdown`, `modal`                                                                                                                                                                                         |
| Text               | `eyebrow`, `section-label`, `card-title`, `card-heading`, `card-lede`, `field-caption`                                                                                                                                                                                                                                                       |
| Kennzahlen, Listen | `stat-tile`, `stat-value`, `stat-label`, `tile-grid`, `icon-tile`, `thumb` mit `thumb-lg`, `avatar`, `list-row`, `session-row`, `num` (Betrag in Zelle oder Zeile)                                                                                                                                                                           |
| Buttons            | `btn` mit `btn-sm`, `btn-xs`, `btn-primary`, `btn-ghost`, `btn-danger`; `title-action`                                                                                                                                                                                                                                                       |
| Formulare          | `input`, `readonly-field`, `label`, `control`, `search-field`, `search-input`, `toolbar`, `chip`, `switch` (Schalter auf Checkbox)                                                                                                                                                                                                           |
| Meldungen          | `tag`, `badge` mit `-neutral`, `-accent`, `-success`, `-warning`, `-danger`; `alert` mit `-info`, `-success`, `-warning`, `-danger`                                                                                                                                                                                                          |
| Zustände           | `empty-state`, `empty-card`, `skeleton`, `progress`                                                                                                                                                                                                                                                                                          |
| Links              | `link`, `link-muted`, `link-strong`                                                                                                                                                                                                                                                                                                          |
| Diagramme          | `heatmap` mit `heatmap-cell` (Farbe aus `--heat`), `bar-row` mit `bar-row-wide` (Beschriftung, `progress`-Spur, Wert), `swatch` (Farbfeld der Legende)                                                                                                                                                                                       |
| Gruppen, Schritte  | `.disclosure` auf `<details>` (Pfeil vor dem ersten Kind der Zusammenfassung), `.steps` auf `<ol>` (nummerierte Kreise)                                                                                                                                                                                                                      |
| Tabellen           | `.data-table` auf dem `<table>` mit `.data-table-flush` (in einer Karte) und `.data-table-wrap` (Zellen umbrechen), `.dl-list` auf dem `<dl>` (Layer `components`, gestalten ihre Kinder)                                                                                                                                                    |

Zustände hängen an Attributen statt an Klassen: `aria-current="page"` für den aktiven Nav-Link und Reiter, `aria-pressed` oder eine angehakte Checkbox im Chip, `data-active` für die hervorgehobene Listenzeile. Alle Bausteine nutzen nur Theme-Tokens und folgen damit dem dunklen Modus. Varianten wie `lg:card` funktionieren, und eine einzelne Utility daneben überschreibt den Baustein.

Massstab ist savvy: Ein Baustein kommt in der Form ins Paket, die savvy nutzt, und die Apps passen sich an. App-Eigenes wie die mobile Navigation, Glass oder Material-3-Formulare bleibt in der App.

## Dunkler Modus

Folgt `prefers-color-scheme`. Eine App, die nur hell sein soll, setzt `data-theme="light"` auf `<html>`; ohne das Attribut gilt der Systemmodus. Umgestellt sind die Flächen-, Text-, Rand- und Akzent-Tokens sowie die Status-Stufen 50, 100, 200, 600 und 800. Die übrigen Stufen behalten den hellen Wert.

## Prüfen

```sh
npm install
npm test
```

Der Test baut das Theme mit der Tailwind-CLI und prüft, dass Utilities und der dunkle Modus im Ergebnis stehen.

## Storybook

Alle Bausteine stehen als Stories unter `stories/`. Lokal läuft Storybook in [dde](https://github.com/whatwedo/dde) unter <https://design.test>:

```sh
dde project:up
```

Ohne dde geht es auch direkt mit `npm run storybook` (Port 6006). Den dunklen Modus schaltet das Betriebssystem oder die Browser-Devtools um; der Schalter «Theme» in der Toolbar setzt `data-theme="light"`.
