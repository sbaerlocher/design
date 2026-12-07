<!-- For AI assistants. Human contributors: see CONTRIBUTING.md. -->

# design

Shared Tailwind CSS v4 theme for savvy and sift. One file, `theme.css`, consumed as a git dependency (`github:sbaerlocher/design#vX.Y.Z`) and imported after `tailwindcss`.

## What belongs here

- Tokens both apps use: fonts, type steps, neutrals, text, borders, accent and status scales, radius, shadows, spacing.
- The dark-mode override (`prefers-color-scheme`), unlayered so it wins over the theme layer.

App-specific tokens stay in the app (savvy: glass, Material 3, giftcard, transfer, scanner, device chrome). Fonts are named, not loaded.

## Changing a token

1. Light values come from savvy's design files, dark values from sift. Change both modes together when the token is inverted in dark mode.
2. A renamed or removed token is breaking for both apps: bump the major version.
3. Add a check to `test/theme.test.ts` when a token drives a utility the apps rely on.

## Commands

| Task         | Command                |
| ------------ | ---------------------- |
| Test         | `npm test`             |
| Lint         | `npm run lint`         |
| Format check | `npm run format:check` |
| Typecheck    | `npm run typecheck`    |
| Format       | `npm run format`       |
| Build        | `npm run build`        |

`build` and `test` compile `test/input.css` with the Tailwind CLI; there is no published build output.

## Releases

Tag `vX.Y.Z` on `main` and update `CHANGELOG.md`. Consumers pin the tag; Renovate raises the bump.
