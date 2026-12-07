# Code Review Guidelines

## Scope

In scope:

- `theme.css` (tokens and dark-mode override)
- Tests in `test/`
- CI workflow and Renovate configuration changes

Out of scope:

- `package-lock.json`
- Renovate dependency-only PRs (patch/minor with automerge enabled)

## Required checks

- All checks pass (`npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test`, `npm run build`)
- A renamed or removed token is marked breaking (`!` and `BREAKING CHANGE:`), because both consuming apps break
- Tokens inverted in dark mode keep a dark value; text and fill pairs stay at WCAG AA (4.5:1)
- No app-specific token (used by only one app) lands in `theme.css`

## Severity levels

| Level        | Meaning                                             | Merge impact       |
| ------------ | --------------------------------------------------- | ------------------ |
| Bug          | Incorrect behavior or broken contract               | Blocks merge       |
| Nit          | Minor issue — suboptimal but not incorrect          | Non-blocking       |
| Pre-existing | Issue present before this PR; flagged for awareness | No action required |

## Skip

- Renovate PRs with `automerge: true` (patch/minor) after CI passes
- Documentation-only changes with no functional impact
