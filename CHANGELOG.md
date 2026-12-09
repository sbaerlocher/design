# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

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
