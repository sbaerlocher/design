# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.7.0] - 2026-12-24

### Added

- **components.css**: `card-head`, the title row of a card with links or a button on the right, in the form of savvy's session list.
- **components.css**: `card-wide-shrink`, a card that spans two columns in `card-grid` and one in `card-grid-narrow`, so it sits below a wide card beside a `card-tall` and shares its row once a filter panel opens.

## [0.6.0] - 2026-12-12

### Added

- **components.css**: `sparkline`, a mini column chart for a table cell with one child per period (sift's product list); `progress` is a flex track, so several fills stack into one bar without an extra `flex` and a fill needs no `h-full`.
- **Storybook**: a Foundations page with every colour, type step, spacing, radius and shadow token, read from `theme.css` and `platform.css` at build time.
- **platform.css**: native phone chrome in the form of savvy's screens: iOS liquid glass, Android Material 3 tokens, mobile nav offsets, the top offset for the installed iOS PWA (`main-ios-top`, from savvy #584) and the iOS and M3 form skins, exported as `@sbaerlocher/design/platform.css`, with dark values that follow the theme's dark surfaces.
- **Storybook**: phone templates (wallet and settings for iOS and Android) and the desktop templates at tablet width.
- **components.css**: `title-action-primary` for the filled main action in the title row, as on savvy's admin and notification pages.
- **components.css**: `data-warn` on a `data-table` row tints it and draws a warning edge without moving the cells, for rows that need attention.
- **components.css**: `card-edge` for a coloured left edge in the form of savvy's wallet tiles and detail card; the app sets the colour with `--edge`.
- **components.css**: `title-action-danger` for a destructive title action (delete), as on savvy's detail pages.
- **components.css**: `back-link` for the back link in the eyebrow slot of a detail or form page, in savvy's form: eyebrow step without uppercase.
- **Storybook**: a grid overview under Layout/Grids and page templates for savvy v2's desktop pages (dashboard, list with and without filter, detail, form, settings, admin list) and sift's statistics and table pages, built only from the package's building blocks.
- **components.css**: `.data-table-fit` as the scroll wrapper of a `data-table`; below 56rem it narrows the cell padding and hides columns marked `col-optional`, so a table beside a filter panel fits without scrolling sideways.

### Changed

- **components.css**: `page-title` sits 6px below the eyebrow or back link instead of 2px, so the kicker and the title no longer read as one block.
- **components.css**: `.disclosure` is redesigned: a chevron icon that turns, a hover and focus state on the summary, a bold open summary, the body indented under the summary text on a guide line, and `data-selected` to highlight a group. The summary is now a row of the chevron and its content: wrap what was the summary's own markup in a child, e.g. `<summary class="bar-row">…</summary>` becomes `<summary><div class="bar-row">…</div></summary>`, and drop the `pl-4` offsets.

### Removed

- **components.css**: `data-table-flush`. A table always sits in a `panel`, so every table has the same edge-to-edge head: replace `<div class="card">…<table class="data-table data-table-flush">` with `<section class="panel"><div class="panel-head">…</div><div class="data-table-fit border-t border-border-soft"><table class="data-table">`.
- **components.css**: `empty-card`. A stand-alone empty state is `card card-flat` with `empty-state` inside: replace `<div class="empty-card">…</div>` with `<div class="card card-flat"><div class="empty-state">…</div></div>`.
- **components.css**: `layout-aside`, `layout-main` and `layout-side`. Every page with a main and a side column now uses `layout-2-1`: replace `layout-aside` with `layout-2-1 items-start`, drop `layout-main`, and replace `layout-side` with `flex flex-col gap-5` if the side column stacks cards.

### Fixed

- **components.css**: a `title-action` in a `toolbar` is 40px high like the search field beside it; in the title row it stays 42px (`--title-action-h`).
- **components.css**: `heatmap-cell` shows any value with at least 15% of the accent, and a cell marked `data-empty` keeps the plain base, so small values stay apart from empty cells in dark mode. Migration: mark cells without a value with `data-empty`, or they show the 15% floor.
- **theme.css**: Tailwind's `dark:` variant follows the same condition as the dark tokens, so a `dark:` utility in an app stays light under `data-theme="light"` (savvy's confirm dialog turned dark on a light page).
- **components.css**: `modal` and `dropdown` take the 13px radius of the card family instead of 18px and 15px; `empty-state` uses `text-sm` as savvy's empty state.
- **components.css**: `panel` takes the radius, border and shadow of `card`, so a table panel and the cards beside it look like one set.
- **components.css**: `badge` takes savvy's pill form: eyebrow size at medium weight without tracking, `px-2`; `badge-neutral` uses `text-text-subtle` and `badge-warning` `bg-warning-50`, as savvy's expiry badge.
- **components.css**: in `card-grid-narrow` a `card-wide` fills the whole row instead of shrinking to one column, a `card-tall` drops to one row, and one-column cards move up into the gaps, so wide charts keep their width while the filter panel is open.
- **components.css**: `bar-row-wide` keeps the 6rem value column of `bar-row` instead of sizing it per row, so the bars of rows with short and long amounts line up.
- **components.css**: `badge-warning` has a warning border, so the pill keeps its shape on a tinted warning row.
- **components.css**: the open marker of `.disclosure` stays in line with the summary text instead of jumping above it when it rotates.

## [0.5.0] - 2026-12-11

### Added

- **theme.css**: `data-theme="light"` on `<html>` opts out of dark mode; without the attribute the theme follows the system as before. The dark override keeps the specificity of `:root`.
- **base.css**: savvy's `-webkit-tap-highlight-color: transparent` and `overflow-y: scroll` on `html`, and Edge's password reveal and clear controls hidden. A scroll lock now belongs on `html`, not `body`.

### Changed

- **components.css**: `btn` has no border by default, as in savvy; `btn-ghost` sets `--btn-border-width: 1px` and stays 2px larger than the filled tones.
- **base.css**: drop-down `<select>` uses savvy's SVG chevron instead of the two gradients, in savvy's grey and in dark mode in the dark `text-muted`.

## [0.4.1] - 2026-12-10

### Fixed

- **components.css**: `thumb` lifts Preflight's `max-width: 100%` on `img`, so a thumbnail in an auto-width table cell keeps its width.

## [0.4.0] - 2026-12-09

### Added

- **components.css**: `heatmap` and `heatmap-cell` for weekday x hour charts; the cell colour comes from an inline `--heat` percentage.
- **components.css**: `thumb` with `thumb-lg` for product pictures in rows.
- **components.css**: `card-grid` dashboard grid with equal-height rows, `card-wide` (all columns but one), `card-tall` (two rows) and `card-grid-narrow` (two columns instead of three), `card-grid-single` (one column).
- **components.css**: `card-heading`, `session-row`, `readonly-field` and `tag` from savvy's settings screens.
- **base.css**: savvy's element base on top of Tailwind's Preflight: ground, font and text colour on `body`, antialiasing, a stable scrollbar gutter, the pointer on buttons and one chevron for every `<select>`. Exported as `@sbaerlocher/design/base.css`.
- **components.css**: `switch` (savvy's toggle on a checkbox), `bar-row` and `bar-row-wide` (chart row of label, `progress` track and value), `num` (right-aligned mono figures), `swatch` (legend colour key) and `scrollbar-none` from savvy.
- **components.css**: `disclosure` (collapsible `<details>` group with a turning marker) and `steps` (numbered `<ol>`), both in `@layer components`.
- **components.css**: `data-table-flush` drops the outer cell padding for a table inside a card, `data-table-wrap` lets cells wrap.

### Changed

- **components.css**: `data-table` cells take their side padding and wrapping from `--data-table-px` and `--data-table-wrap`; the default look is unchanged.
- **components.css**: `bar-row` labels end in an ellipsis instead of wrapping the row.

## [0.3.0] - 2026-12-09

### Changed

- **components.css**: `card` is now the raised card of savvy's dashboard and merchant list (soft edge, `shadow-card`). The bordered flat card is `card card-flat`, the danger card `card card-danger`; both modifiers only set custom properties.
- **theme.css**: new `card-edge` colour; dark mode drops `shadow-card` and gives the card edge a visible value.

## [0.2.0] - 2026-12-09

### Added

- **components.css**: savvy's desktop layout as Tailwind utilities: page frame and three-column grid, navigation, tabs, filter side panel, footer, cards and panels, tables, stat tiles, lists, buttons, form fields, chips, badges, alerts, empty states and links. State is marked with `aria-current`, `aria-pressed`, a checked input or `data-active`.
- **theme.css**: dark values for accent 200 and 800, status steps 50 and 200 and `tile-tint`.

## [0.1.0] - 2026-12-07

### Added

- **theme.css**: shared Tailwind v4 theme for savvy and sift with light tokens from savvy and a system-driven dark mode from sift.

[Unreleased]: https://github.com/sbaerlocher/design/compare/v0.7.0...HEAD
[0.7.0]: https://github.com/sbaerlocher/design/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/sbaerlocher/design/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/sbaerlocher/design/compare/v0.4.1...v0.5.0
[0.4.1]: https://github.com/sbaerlocher/design/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/sbaerlocher/design/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/sbaerlocher/design/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/sbaerlocher/design/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/sbaerlocher/design/releases/tag/v0.1.0
