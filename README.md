# design

Gemeinsames Tailwind-v4-Theme für [savvy](https://github.com/sbaerlocher/savvy) und sift: warme Neutraltöne, Petrol-Akzent, Instrument Sans und IBM Plex Mono, heller und dunkler Modus.

## Einbinden

```sh
npm install --save-dev github:sbaerlocher/design#v0.1.0
```

```css
@import 'tailwindcss';
@import '@sbaerlocher/design/theme.css';
```

Die Schriften lädt jede App selbst, das Theme nennt nur die Familien. App-eigene Tokens (bei savvy z. B. Glass, Material 3, Giftcard) bleiben in der App und ergänzen das Theme mit einem eigenen `@theme`-Block.

## Dunkler Modus

Folgt `prefers-color-scheme`. Umgestellt sind die Flächen-, Text-, Rand- und Akzent-Tokens sowie die Status-Stufen 100, 600 und 800. Die übrigen Stufen behalten den hellen Wert.

## Prüfen

```sh
npm install
npm test
```

Der Test baut das Theme mit der Tailwind-CLI und prüft, dass Utilities und der dunkle Modus im Ergebnis stehen.
