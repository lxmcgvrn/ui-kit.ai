---
title: Update the contributor docs and agent guides for the monorepo
status: todo
priority: p2
type: docs
size: s
depends_on: [monorepo-ci-and-release]
---

## Context

`CONTRIBUTING.md` describes a single-package repo, and several `AGENTS.md` files and comments point at `src/` paths that no longer exist. Read `CONTRIBUTING.md`, `README.md`, `packages/components/AGENTS.md` and `apps/docs/AGENTS.md` (moved from `src/components` and `src/docs`), `backlog/README.md`, and `backlog/monorepo/README.md` for the decisions to write down.

## Work required

1. Rewrite the structure section of `CONTRIBUTING.md` for the new layout: the workspace groups, how the packages relate, what `pnpm dev`, `build`, `check` and `smoke:pack` do, and where a new example or tool goes.
2. Write down the rules that now matter: no tsconfig `paths` or workspace aliases anywhere, subpath `imports` for in-package aliases, just-in-time packages in dev, explicit `@source` lines in `global.css`, no `[...slug]` docs route, and never `rm -rf .next`.
3. Fix every path in the READMEs, AGENTS files, backlog docs and code comments that points at the old `src/` layout.
4. Mention in `CONTRIBUTING.md` that release-please now tracks only `packages/components`, so docs-only commits no longer need a `docs:` prefix to avoid a version bump.

## Acceptance criteria

- [ ] `CONTRIBUTING.md` describes the monorepo layout and the rules above, and no longer says the repo is a single package.
- [ ] `grep -rn 'src/components\|src/docs\|src/theme\|src/mocks' --include='*.md' --include='*.mdx' --include='*.mjs' --include='*.ts' --include='*.tsx' --include='*.json' .` finds nothing outside `node_modules`, the lockfile and the changelog.
- [ ] The AGENTS files point at their new locations, and `backlog/README.md` shows the epic layout.
- [ ] `pnpm check` passes.

## Out of scope

- Documenting component behaviour or changing docs page content.
- Rewriting the changelog's history.
