---
title: Make a fresh clone install, check and run with no hidden steps
status: todo
priority: p2
type: chore
size: s
depends_on: [monorepo-docs-and-guides]
---

## Context

A new contributor clones the repo, runs `pnpm install`, then `pnpm check` and `pnpm dev`. Today that fails in three ways, none of them written down, and CI hides two of them:

1. **Generated theme.** The browser test setup (`vitest.browser.css`) imports `packages/components/src/index.css`, which needs the generated theme CSS. Nothing generates it before `pnpm check`, so every browser test file fails to load with `Failed to fetch dynamically imported module`. CI passes only because `.github/workflows/code-quality.yml` runs `pnpm build` (which runs `gen:theme`) before `pnpm check`.
2. **Playwright browser.** Vitest browser mode needs Playwright's Chromium for the pinned `playwright` version. Without it, the run dies with `browserType.launch: Executable doesn't exist`. CI has no explicit `playwright install` step, so find out why it passes there before choosing a fix.
3. **Node version.** `.nvmrc` and `engines` say Node 22, but nothing enforces it. On a newer Node, `pnpm install` only warns, and later failures don't point back at the version.

This ticket is about the end state after the monorepo epic (`apps/docs`, `packages/*`, Turborepo), so read `backlog/monorepo/README.md` and the root `README.md` and `CONTRIBUTING.md` as they are by then. Some of these may already be solved by the move, for example if Turbo's `test` task depends on `gen`. Check each one against a real fresh clone before changing anything.

## Work required

Clone the repo into a scratch directory (`git clone <this checkout> <tmp>`, outside the repo), with an empty Playwright cache (`PLAYWRIGHT_BROWSERS_PATH` pointed at an empty directory) and no generated files. Follow only what `README.md` and `CONTRIBUTING.md` say, and fix every step that fails:

- Prefer making the tooling do the step over documenting it. For example, the test task generates the theme it needs, rather than the docs telling people to run `gen:theme` first.
- Where a step can't be automated sensibly, such as downloading a browser, put it in a short "Getting started" section in `CONTRIBUTING.md`, and make the failure point at that section.
- Make the wrong Node major fail fast with a clear message (for example `engine-strict=true` in `.npmrc`), and say how to get the right version (`.nvmrc`).
- Make CI follow the same path a contributor does: if `pnpm check` no longer needs `pnpm build` first, CI shouldn't rely on that order to pass.

Write down only what a fresh clone needs. Leave out history and migration notes about how the layout changed.

## Acceptance criteria

- [ ] In a fresh clone on Node 22 with an empty Playwright cache, the steps in `CONTRIBUTING.md` lead to a passing `pnpm check`, with no other commands.
- [ ] In the same clone, `pnpm dev` serves `/docs/components/tooltip` with a 200.
- [ ] `pnpm check` passes without `pnpm build` having run first, and CI no longer depends on that order.
- [ ] `pnpm install` on a Node major other than 22 fails with a message that names the required version.
- [ ] `CONTRIBUTING.md` has a short "Getting started" section with only the steps a fresh clone needs, and no migration history.
- [ ] `pnpm check` passes.

## Out of scope

- Documenting how or why the repo layout changed.
- Supporting Node versions other than the one in `.nvmrc`.
- Editor setup, and the docs site's own content.
