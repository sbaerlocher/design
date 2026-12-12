<!-- For AI assistants. Human contributors: see CONTRIBUTING.md. -->

# design

Shared Tailwind CSS v4 theme and building blocks for savvy and sift. Four files, `theme.css` (tokens), `base.css` (element base on top of Tailwind's Preflight), `components.css` (building blocks as `@utility`) and `platform.css` (native phone chrome), consumed as a git dependency (`github:sbaerlocher/design#vX.Y.Z`) and imported after `tailwindcss`.

## What belongs here

- Tokens both apps use: fonts, type steps, neutrals, text, borders, accent and status scales, radius, shadows, spacing.
- The dark-mode override (`prefers-color-scheme`), unlayered so it wins over the theme layer.
- Element base both apps share (`base.css`, in `@layer base`): only rules for bare elements, never a look of its own.

- Building blocks savvy already uses (`card`, `btn*`, `input`, `label`, `badge*` …), written only with theme tokens. savvy is the reference: a block enters the package in savvy's form, and sift adapts to it, never the other way round.

Native platform chrome lives in `platform.css` (iOS liquid glass, Android Material 3, mobile nav offsets, form skins); the app decides the platform and applies it. Domain tokens stay in the app (savvy: giftcard, transfer, scanner, barcode, device mockups). Fonts are named, not loaded; only the Storybook preview loads them, self-hosted through Fontsource (`.storybook/preview.ts`), never from an external font service.

## Changing a token

1. Light values come from savvy's design files, dark values from sift. Change both modes together when the token is inverted in dark mode.
2. A renamed or removed token is breaking for both apps. The package is in beta (0.x): bump the minor version and note the migration under Removed in `CHANGELOG.md`; the major version stays 0 until 1.0 is decided.
3. Add a check to `test/theme.test.ts` when a token drives a utility the apps rely on.

## Changing a building block

1. Change it in savvy's form first; a block that changes look changes both apps.
2. A modifier never sets a property its base block sets: Tailwind orders utilities by property, not by name. Pass size or border colour through a custom property (`--btn-px`, `--btn-border`, `--badge-border`) instead.
3. State is an attribute (`aria-current`, `aria-pressed`, `data-active`), not a modifier class.
4. A block that styles its children goes into `@layer components`, so a single utility on a child still wins.

## Commands

| Task         | Command                |
| ------------ | ---------------------- |
| Test         | `npm test`             |
| Lint         | `npm run lint`         |
| Format check | `npm run format:check` |
| Typecheck    | `npm run typecheck`    |
| Format       | `npm run format`       |
| Build        | `npm run build`        |
| Storybook    | `dde project:up`       |

`build` and `test` compile `test/input.css` with the Tailwind CLI; there is no published build output.

Storybook (`stories/`, `.storybook/`) shows every building block at <https://design.test> through dde (`docker-compose.yml`, `.dde/`). A new or changed block gets its story in the matching `stories/*.stories.ts`.

## Releases

Tag `vX.Y.Z` on `main` and update `CHANGELOG.md`. Consumers pin the tag; Renovate raises the bump.
