---
title: Check the docs site's speed against the baseline
status: done
priority: p1
type: test
size: s
depends_on: [monorepo-move-into-workspace]
---

## Context

The move is only a success if the docs site is as fast to iterate on as before. `monorepo-baseline` recorded the numbers and `tools/docs-perf/docs-perf.ts` re-measures them. Read `backlog/monorepo/README.md`, especially `## Baselines` and `## Spike findings`.

Likely causes if something regressed: the docs app compiling a symlinked package slower than local source, a broader file watcher scope, Tailwind scanning more files, the props-table language service resolving through the workspace, or Turbo's cache hashing adding start-up time to `pnpm dev`.

If another `next dev` holds the lock, don't kill it: set this ticket `blocked`.

## Work required

Run `tools/docs-perf/docs-perf.ts` and write the results under `## After the move` in `backlog/monorepo/README.md`, next to the baselines, with the percentage change for each metric. A metric within 20% of its baseline, or faster, passes. Fix any regression at its cause. If one resists a reasonable attempt, set the ticket `blocked` and write what you tried.

Also check that editing a component file in `packages/components/src` hot-reloads the docs page that uses it without a full reload, and that the docs production build output has no missing pages.

## Acceptance criteria

- [x] `## After the move` has a table of all five metrics with the change from baseline.
- [x] Each metric is within 20% of its baseline, or the README explains the cause and the ticket is blocked.
- [x] An edit to a component source file shows on a docs page that renders it, with no restart.
- [x] `pnpm build` produces the same set of pages as before the move.
- [x] `pnpm check` passes.

## Out of scope

- Speeding the docs up beyond the baseline.
- Changing the docs' content or design.
