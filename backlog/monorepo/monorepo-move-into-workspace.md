---
title: Move the repo into a pnpm and Turborepo workspace
status: done
priority: p1
type: refactor
size: m
depends_on: [monorepo-source-spike]
---

## Context

This is the move itself. It can't land in pieces: a half-moved repo doesn't build, so the whole layout changes in one green commit. Keep it mechanical, and copy the working config from `## Spike findings` in `backlog/monorepo/README.md` instead of redesigning. If it still can't land as one commit, stop and split the ticket.

Read `backlog/monorepo/README.md` for the target layout and decisions, then the root `package.json`, `vite.config.mjs`, `vitest.config.mjs`, `tsconfig*.json`, `eslint.config.mjs`, `tools/smoke-pack/smoke-pack.sh`, and `src/docs/next.config.mjs`.

Where things go:

- `src/components` to `packages/components/src`, `src/theme` to `packages/theme/src`, `src/mocks` to `packages/mocks/src`, `src/docs` to `apps/docs`.
- `packages/components/src/index.css` imports the generated theme CSS, and `components/types/intent.ts` re-exports a type from the theme. The library therefore depends on the private theme package, and its build must bundle that CSS and type. The published tarball must not need `@ui-kit.ai/theme`.
- `gen:theme` becomes the theme package's `gen` task, and its output stays git-ignored.

## Work required

1. Add `pnpm-workspace.yaml` with `apps/*`, `packages/*` and `tools/*`, and slim the root `package.json` to a private workspace root with the repo tooling only: `turbo`, `typescript`, ESLint and Prettier with their plugins, `tsx`.
2. Give each package its own `package.json` with only the dependencies it uses. The library keeps its real `dependencies` and `peerDependencies`, and the tooling it needs for build and tests goes in its `devDependencies`. The docs app depends on the three packages with `workspace:*`.
3. Move the files with `git mv`. Update the Vite library config to live in `packages/components`, and split Vitest so each package runs its own tests. The old root `src/` is gone when you finish.
4. Delete every tsconfig `paths` block, and every Vitest, Vite or Next alias for a workspace package. Replace the docs app's `@/` alias with `package.json` `imports`, as the spike found. Each package gets its own `tsconfig.json` extending the root `tsconfig.base.json`.
5. Add `turbo.json` with `gen`, `build`, `check:tsc` and `test` tasks, correct `dependsOn`, `inputs` and `outputs` (include `!.next/cache/**` and `!.next/dev/**` for the docs), and the root tasks (`//#check:prettier`, `//#check:eslint`, `//#check:backlog`). `dev` is not a Turbo task. Keep the root script names `dev`, `build`, `check`, `fix` and `smoke:pack`. `pnpm dev` runs the cached `gen`, then the docs dev server directly.
6. Point `turbopack.root` and `outputFileTracingRoot` at the repo root.
7. In `apps/docs/app/global.css`, import the library stylesheet through its package export, and keep explicit `@source` lines for `packages/components/src` and `packages/theme/src`.
8. Update every `path='../components/...'` prop in the docs pages so the props tables still resolve, and keep `apps/docs/lib/props.ts` showing props declared in this library and in React Aria.
9. Update `tools/docs-perf/docs-perf.ts` and `tools/smoke-pack/smoke-pack.sh` for the new paths. They move to `tools/` in a later ticket.

## Acceptance criteria

- [x] `pnpm install` succeeds and the lockfile is committed.
- [x] `grep -rn '"paths"' --include='tsconfig*.json' .` finds nothing outside `node_modules`, and no config aliases a workspace package.
- [x] `pnpm check` passes, and `pnpm build` builds the library and the static docs.
- [x] `pnpm dev` starts the docs app, and a docs page and an example render.
- [x] A props table for a component shows a prop declared in `react-aria-components`, for example `offset` on the tooltip page.
- [x] `pnpm smoke:pack` passes, and the tarball of `packages/components` has only `dist` and installs without `@ui-kit.ai/theme` or `@ui-kit.ai/mocks`.
- [x] `git log --follow` on a moved component file shows its history, and no `src/` directory remains at the repo root.
- [x] The Turbo `gen` task is cached on a second run.

## Out of scope

- Moving the `backlog` tooling, `smoke-pack` and `docs-perf` into `tools/`.
- CI, release-please, the publish workflow and the deploy.
- Rewriting docs and AGENTS files (the last ticket does that).
- Any speed tuning. The next ticket measures first.
