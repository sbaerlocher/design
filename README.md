# design

Gemeinsames Tailwind-v4-Theme für [savvy](https://github.com/sbaerlocher/savvy) und sift: warme Neutraltöne, Petrol-Akzent, Instrument Sans und IBM Plex Mono, heller und dunkler Modus.

## Einbinden

```sh
npm install --save-dev github:sbaerlocher/design#v0.2.0
```

```css
@import 'tailwindcss';
@import '@sbaerlocher/design/theme.css';
@import '@sbaerlocher/design/components.css';
```

Die Schriften lädt jede App selbst, das Theme nennt nur die Familien. App-eigene Tokens (bei savvy z. B. Glass, Material 3, Giftcard) bleiben in der App und ergänzen das Theme mit einem eigenen `@theme`-Block.

## Bausteine

`components.css` bringt die wiederkehrenden Bausteine aus savvy als Utilities: `card`, `btn` mit Grössen (`btn-sm`, `btn-xs`) und Farben (`btn-primary`, `btn-ghost`, `btn-danger`, `btn-text`), `input`, `label`, `control`, `title-action`, `eyebrow` sowie `badge` mit `badge-neutral`, `-success`, `-warning` und `-danger`. Sie nutzen nur Theme-Tokens und folgen damit dem dunklen Modus. Varianten wie `sm:card` funktionieren, und eine einzelne Utility daneben (`card p-0`) überschreibt den Baustein.

Massstab ist savvy: Ein neuer Baustein kommt erst ins Paket, wenn savvy ihn so nutzt. App-Eigenes wie Navigation, Glass oder Material-3-Formulare bleibt in der App.

## Dunkler Modus

Folgt `prefers-color-scheme`. Umgestellt sind die Flächen-, Text-, Rand- und Akzent-Tokens sowie die Status-Stufen 100, 600 und 800. Die übrigen Stufen behalten den hellen Wert.

## Prüfen

```sh
npm install
npm test
```

Der Test baut das Theme mit der Tailwind-CLI und prüft, dass Utilities und der dunkle Modus im Ergebnis stehen.
