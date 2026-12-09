# design

Gemeinsames Tailwind-v4-Theme für [savvy](https://github.com/sbaerlocher/savvy) und sift: warme Neutraltöne, Petrol-Akzent, Instrument Sans und IBM Plex Mono, heller und dunkler Modus.

## Einbinden

```sh
npm install --save-dev github:sbaerlocher/design#v0.3.0
```

```css
@import 'tailwindcss';
@import '@sbaerlocher/design/theme.css';
@import '@sbaerlocher/design/components.css';
```

Die Schriften lädt jede App selbst, das Theme nennt nur die Familien. App-eigene Tokens (bei savvy z. B. Glass, Material 3, Giftcard) bleiben in der App und ergänzen das Theme mit einem eigenen `@theme`-Block.

## Bausteine

`components.css` bringt das Desktop-Layout von savvy als Tailwind-Utilities, in der Form der an die Mockups angeglichenen Seiten.

| Bereich            | Utilities                                                                                                                                                                                                       |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Seitenrahmen       | `page`, `page-container`, `page-header`, `page-title`, `page-subtitle`, `page-actions`, `layout-grid` (1 → 3 Spalten), `layout-2-1` (Hauptbereich über 2 Spalten), `layout-aside`, `layout-main`, `layout-side` |
| Navigation         | `topnav`, `topnav-row`, `topnav-brand`, `nav-link`, `icon-btn`, `icon-btn-sm`, `tabs`, `tab`                                                                                                                    |
| Footer             | `footer`, `footer-grid`, `footer-heading`, `footer-bottom`                                                                                                                                                      |
| Flächen            | `card` (erhöht) mit `card-flat` (Formulare) und `card-danger`, `panel`, `panel-head`, `panel-count`, `panel-empty`, `inset-box`, `dropdown`, `modal`                                                            |
| Text               | `eyebrow`, `section-label`, `card-title`, `card-lede`, `field-caption`                                                                                                                                          |
| Kennzahlen, Listen | `stat-tile`, `stat-value`, `stat-label`, `tile-grid`, `icon-tile`, `avatar`, `list-row`                                                                                                                         |
| Buttons            | `btn` mit `btn-sm`, `btn-xs`, `btn-primary`, `btn-ghost`, `btn-danger`; `title-action`                                                                                                                          |
| Formulare          | `input`, `label`, `control`, `search-field`, `search-input`, `toolbar`, `chip`                                                                                                                                  |
| Meldungen          | `badge` mit `-neutral`, `-accent`, `-success`, `-warning`, `-danger`; `alert` mit `-info`, `-success`, `-warning`, `-danger`                                                                                    |
| Zustände           | `empty-state`, `empty-card`, `skeleton`, `progress`                                                                                                                                                             |
| Links              | `link`, `link-muted`, `link-strong`                                                                                                                                                                             |
| Tabellen           | `.data-table` auf dem `<table>`, `.dl-list` auf dem `<dl>` (Layer `components`, gestalten ihre Kinder)                                                                                                          |

Zustände hängen an Attributen statt an Klassen: `aria-current="page"` für den aktiven Nav-Link und Reiter, `aria-pressed` oder eine angehakte Checkbox im Chip, `data-active` für die hervorgehobene Listenzeile. Alle Bausteine nutzen nur Theme-Tokens und folgen damit dem dunklen Modus. Varianten wie `lg:card` funktionieren, und eine einzelne Utility daneben überschreibt den Baustein.

Massstab ist savvy: Ein Baustein kommt in der Form ins Paket, die savvy nutzt, und die Apps passen sich an. App-Eigenes wie die mobile Navigation, Glass oder Material-3-Formulare bleibt in der App.

## Dunkler Modus

Folgt `prefers-color-scheme`. Umgestellt sind die Flächen-, Text-, Rand- und Akzent-Tokens sowie die Status-Stufen 50, 100, 200, 600 und 800. Die übrigen Stufen behalten den hellen Wert.

## Prüfen

```sh
npm install
npm test
```

Der Test baut das Theme mit der Tailwind-CLI und prüft, dass Utilities und der dunkle Modus im Ergebnis stehen.
