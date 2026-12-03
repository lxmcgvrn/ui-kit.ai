# Epic: split the repo into a Turborepo monorepo

This reverses the August 2026 move to a single package. That move was made because everything flowed through `dist` and was slow. The split only works if packages stay **just-in-time**: in dev, the docs app reads component source directly, and nothing builds on the way. Docs iteration speed is the constraint every ticket here answers to.

Work the tickets in order. Run them on one dedicated branch, with no other work in flight, since the move touches nearly every path. Don't merge to `main` before `monorepo-ci-and-release` is done: release-please and the docs deploy read paths that change.

## Target layout

| Path                  | What it is                                                                                          |
| --------------------- | --------------------------------------------------------------------------------------------------- |
| `apps/docs`           | The Next.js docs site and every example (`apps/docs/components/examples`, already docs-side today). |
| `packages/components` | `@ui-kit.ai/components`: the published library, built with Vite, with the browser tests.            |
| `packages/theme`      | `@ui-kit.ai/theme`: the palette and CSS generator and `themeCss`. **Private** for now.              |
| `packages/mocks`      | `@ui-kit.ai/mocks`: private, shared by the library's tests and the docs.                            |
| `tools/*`             | Packages for managing the repo, each with a `bin`: `backlog`, `smoke-pack`, `docs-perf`.            |
| `backlog/`            | Tickets stay at the repo root, as data the `backlog` tool reads.                                    |

`pnpm-workspace.yaml` lists `apps/*`, `packages/*` and `tools/*`.

## Decisions

- **No tsconfig `paths` anywhere**, and no alias in Vitest, Vite or Next config for a workspace package. Packages resolve through their `package.json` `exports`. Aliases within a package use `package.json` `imports` (`#...`), which replaces the docs app's `@/` alias.
- **Just-in-time packages.** `packages/components`, `theme` and `mocks` export TypeScript source in dev. `packages/components` also publishes, so its `publishConfig` swaps `exports` to `dist` at publish time. The spike confirms the exact shape.
- **`next dev` runs directly**, not through Turborepo. Turbo runs and caches `gen`, build, type-check and test. `pnpm dev` runs the cached `gen`, then the docs dev server.
- **ESLint and Prettier stay single root tasks.** Don't recreate shared config packages. `tsconfig.base.json` stays at the root and only holds shared compiler options, which each package extends.
- **Vitest runs per package**, so Turbo can cache each one.
- **`apps/docs/app/global.css` keeps explicit `@source` lines** that point at the package source paths, because Tailwind doesn't scan outside the app or follow symlinks.
- **Release:** release-please moves to `packages/components`, so a docs-only commit stops bumping the library.
- **Examples stay with the docs.** Moving them back next to the components caused the watcher cascade described below.
- The tool directory is `tools/`, not `tooling/`.

## Rules that keep the docs fast

- Every docs page is a static `app/docs/**/page.mdx` route. Never add a dynamic `[...slug]` route: in dev, Next re-imports a dynamic route in a fresh process on every request.
- Dev singletons (the TypeScript language service, Shiki) live on `globalThis`.
- Props tables document only props declared in this library or in React Aria. Keep that filter working after the move: the `node_modules` skip in `apps/docs/lib/props.ts` must not hide a symlinked workspace package.
- Never `rm -rf .next` in `apps/docs`. The user may have their own `pnpm dev` running. If `next dev` refuses to start because another server holds the lock, don't kill it: set the ticket `blocked`.
- Use `git mv` so history follows the files.

## Baselines

Measured on 2026-12-03 at `31b6366b7`, on an Apple M4 Max (16 cores, 64 GB, macOS 26.2) with Node 22.14.0, and nothing else running. Command: `pnpm exec tsx scripts/docs-perf.ts --runs 3`, run three times in a row. Each number is the median of the three runs within the middle invocation; the last column shows the medians of all three invocations.

| Metric                                                                  | Baseline | Three invocations      |
| ----------------------------------------------------------------------- | -------- | ---------------------- |
| Cold start: spawn `next dev` to first 200 on `/docs/components/tooltip` | 3.0 s    | 3.0 s, 3.0 s, 3.1 s    |
| Warm page: median of 5 pages × 5 fetches                                | 44 ms    | 44 ms, 44 ms, 43 ms    |
| Edit to render, component (`code-block.tsx`)                            | 114 ms   | 116 ms, 114 ms, 116 ms |
| Edit to render, docs page (`tooltip/page.mdx`)                          | 155 ms   | 154 ms, 155 ms, 180 ms |
| Production build: `pnpm build:docs`                                     | 8.6 s    | 11.3 s, 8.6 s, 8.7 s   |

- Cold start is spawn to first 200 with a warm Turbopack cache. A truly cold start would mean deleting `.next`, which the rules above forbid.
- The build is one sample per invocation. The first build after a source change runs about 30% slower while Next refills its build cache; once warm it repeats within 2%. Compare warm builds.

## Spike findings

Filled in by `monorepo-source-spike`.

## After the move

Filled in by `monorepo-docs-perf-check`.
