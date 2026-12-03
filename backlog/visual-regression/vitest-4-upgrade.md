---
title: Upgrade Vitest to version 4
status: todo
priority: p2
type: chore
size: m
---

## Context

The repo pins Vitest and `@vitest/browser` at 3.0.8. Vitest's visual regression API, `toMatchScreenshot`, arrived in Vitest 4, along with breaking changes to browser mode.

Four packages run Vitest: `packages/components` (a Chromium browser project and a legacy jsdom project), `packages/theme`, `packages/mocks` and `tools/backlog`. Read Vitest 4's migration guide first, then `packages/components/vitest.config.mjs`. About 12 test files import `@vitest/browser/context`.

## Work required

1. Bump `vitest` and `@vitest/browser` to the latest 4.x in every package that uses them, keeping exact pins as the repo does today.
2. Install the Playwright provider package and pass it as `provider`, in place of the `'playwright'` string. Keep the installed `playwright` version compatible.
3. Replace `test.workspace` with `test.projects` in `packages/components/vitest.config.mjs`, and update the config's JSDoc types.
4. Change every `@vitest/browser/context` import to `vitest/browser`.
5. Fix any other breakage the migration guide lists, without changing what a test checks.

## Acceptance criteria

- [ ] Every package that runs Vitest pins the same 4.x version, and `pnpm ls vitest -r` shows no 3.x.
- [ ] `grep -rn "@vitest/browser/context" packages apps tools` (skipping `node_modules`) finds nothing.
- [ ] `packages/components/vitest.config.mjs` uses `test.projects` and the Playwright provider package.
- [ ] `pnpm check` passes, with the same number of tests as before.

## Out of scope

- Visual regression tests, which come in a later ticket.
- Converting the legacy jsdom suites to browser tests.
- Upgrading Vite, React or Playwright beyond what Vitest 4 needs.
