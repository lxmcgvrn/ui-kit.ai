---
title: Make a fresh clone install, check and run with no hidden steps
status: done
priority: p2
type: chore
size: s
depends_on: [monorepo-docs-and-guides]
---

## Context

A new contributor clones the repo, runs `pnpm install`, then `pnpm check` and `pnpm dev`. Today that fails in three ways, none of them written down, and CI hides two of them:

1. **Generated theme.** The browser test setup (`vitest.browser.css`) imports `packages/components/src/index.css`, which needs the generated theme CSS. Turbo's `test`, `check:tsc` and `build` tasks depend on `gen`, so `pnpm check` generates it first. CI now runs `pnpm check` before `pnpm build`, so it no longer leans on that order.
2. **Playwright browser.** Vitest browser mode needs Playwright's Chromium for the pinned `playwright` version. Without it, the run dies with `browserType.launch: Executable doesn't exist` and a hint to run `pnpm exec playwright install`, which doesn't work from the repo root. CI has an explicit `playwright install` step.
3. **Node version.** `.nvmrc` and `engines` say Node 22, but nothing enforces it. On a newer Node, `pnpm install` succeeds, and later failures don't point back at the version. `engine-strict` isn't an option: it applies to every dependency's `engines`, and `eslint-plugin-jsdoc` needs Node `^22.22.2`, which `.nvmrc` (22.14.0) doesn't meet.

This ticket is about the end state after the monorepo epic (`apps/docs`, `packages/*`, Turborepo), so read `backlog/monorepo/README.md` and the root `README.md` and `CONTRIBUTING.md` as they are by then. Some of these may already be solved by the move, for example if Turbo's `test` task depends on `gen`. Check each one against a real fresh clone before changing anything.

## Work required

Clone the repo into a scratch directory (`git clone <this checkout> <tmp>`, outside the repo), with an empty Playwright cache (`PLAYWRIGHT_BROWSERS_PATH` pointed at an empty directory) and no generated files. Follow only what `README.md` and `CONTRIBUTING.md` say, and fix every step that fails:

- Prefer making the tooling do the step over documenting it. For example, the test task generates the theme it needs, rather than the docs telling people to run `gen:theme` first.
- Where a step can't be automated sensibly, such as downloading a browser, put it in a short "Getting started" section in `CONTRIBUTING.md`, and make the failure point at that section.
- Make the wrong Node major fail fast with a clear message (for example `engine-strict=true` in `.npmrc`), and say how to get the right version (`.nvmrc`).
- Make CI follow the same path a contributor does: if `pnpm check` no longer needs `pnpm build` first, CI shouldn't rely on that order to pass.

Write down only what a fresh clone needs. Leave out history and migration notes about how the layout changed.

## Acceptance criteria

- [x] In a fresh clone on Node 22 with an empty Playwright cache, the steps in `CONTRIBUTING.md` lead to a passing `pnpm check`, with no other commands.
- [x] In the same clone, `pnpm dev` serves `/docs/components/tooltip` with a 200.
- [x] `pnpm check` passes without `pnpm build` having run first, and CI no longer depends on that order.
- [x] `pnpm install` on a Node major other than 22 fails with a message that names the required version.
- [x] `CONTRIBUTING.md` has a short "Getting started" section with only the steps a fresh clone needs, and no migration history.
- [x] `pnpm check` passes.

## Out of scope

- Documenting how or why the repo layout changed.
- Supporting Node versions other than the one in `.nvmrc`.
- Editor setup, and the docs site's own content.
