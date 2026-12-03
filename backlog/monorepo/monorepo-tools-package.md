---
title: Move repo tooling into tools packages with bin entries
status: todo
priority: p1
type: refactor
size: s
depends_on: [monorepo-docs-perf-check]
---

## Context

Everything used to manage the repo, rather than ship it, goes under `tools/`, each as its own small package with a `bin`. Today that is `scripts/backlog` (the backlog lint and next-ticket picker, with tests), `scripts/smoke-pack.sh` and `scripts/docs-perf.ts`. Read `backlog/README.md`, `.githooks/pre-commit`, the root `package.json` scripts, and `backlog/monorepo/README.md`.

The `backlog` tool currently finds the `backlog/` directory relative to its own source file. After the move it must find the repo root instead, by looking upward for `pnpm-workspace.yaml`, so it works from any directory.

## Work required

1. Create `tools/backlog`, `tools/smoke-pack` and `tools/docs-perf`, each private with a `bin` (`backlog`, `smoke-pack`, `docs-perf`), moved with `git mv`. The TypeScript ones run through `tsx`. A shell script can sit behind a small bin wrapper.
2. Make `backlog` locate the repo root as described, and keep its tests, now a per-package Vitest project.
3. Make `pnpm check:backlog`, `pnpm backlog:next`, `pnpm smoke:pack` and the docs-perf command work at the repo root, and update `.githooks/pre-commit` to call them. Add the tools to the root `devDependencies` as `workspace:*` so their bins are on the path.
4. Move the backlog, smoke-pack and docs-perf tasks into `turbo.json` where caching helps, and keep the root script names.
5. Delete the empty `scripts/` directory.

## Acceptance criteria

- [ ] `pnpm check:backlog` and `pnpm backlog:next` print what they printed before the move, from the repo root and from `apps/docs`.
- [ ] `pnpm smoke:pack` passes.
- [ ] The backlog tool's tests run in their own package and pass.
- [ ] A commit that touches only a backlog ticket still runs the pre-commit hook and passes.
- [ ] No `scripts/` directory remains, and no file refers to `scripts/backlog`, `scripts/smoke-pack.sh` or `scripts/docs-perf.ts`.
- [ ] `pnpm check` passes.

## Out of scope

- Changing what the backlog linter enforces.
- Publishing any tool.
- Turning the theme generator into a command-line tool.
