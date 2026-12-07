# Contributing to design

## Setup

You need Node.js as pinned in [`.nvmrc`](./.nvmrc).

```bash
npm install   # also installs the lefthook git hooks
npm test
```

## Commit messages

[Conventional Commits](https://www.conventionalcommits.org/). A renamed or removed token is a breaking change: add `!` after the type and a `BREAKING CHANGE:` footer with the migration step.

## Developer Certificate of Origin

Sign off every commit (`git commit --signoff`).

## Pull request checklist

- [ ] `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` pass
- [ ] Light and dark values updated together where the token is inverted
- [ ] `CHANGELOG.md` updated under `[Unreleased]`

## Reporting security issues

Use **Report a vulnerability** in the repository's Security tab.
