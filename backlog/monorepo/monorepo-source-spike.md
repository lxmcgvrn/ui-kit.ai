---
title: Spike - consume workspace packages as source without aliases
status: done
priority: p1
type: chore
size: m
depends_on: [monorepo-baseline]
---

## Context

The whole epic depends on one claim: the docs app can read `@ui-kit.ai/components` source through a normal workspace link, with no tsconfig `paths` and no bundler alias, and an edit to a component still renders as fast as today. Turborepo calls this a just-in-time package: `exports` point at TypeScript source and there is no build. Its docs say such packages can't use `paths` and should use `package.json` `imports` for aliases within the package.

Today the docs app uses `paths` for `@ui-kit.ai/*` and `@/*`, plus a Vitest alias, because `turbopack.resolveAlias` drops absolute paths and the package's own name otherwise resolves to a stale `dist/`. Read `backlog/monorepo/README.md`, `apps/docs/next.config.mjs`, `apps/docs/tsconfig.json`, `vitest.config.mjs` and the root `package.json`.

Things the Turborepo docs don't answer, which this spike must:

1. Does Next 16 with Turbopack compile a symlinked workspace package whose `exports` point at `.ts` and `.tsx` source? Is `transpilePackages` needed? Does an edit inside that package hot-reload as fast as an edit in the app?
2. Does `package.json` `imports` (`#...`) work in Turbopack, in `.mdx` files, in TypeScript 5.5 and in the props-table language service (`apps/docs/lib/props.ts`)?
3. Does `publishConfig.exports` swap `exports` to `dist` on `pnpm pack`, so the published tarball is right?
4. Does Vitest browser mode resolve a workspace package, including its CSS, with no alias?
5. Does Tailwind generate the right classes with an explicit `@source` that points at the package?
6. Does the props-table language service still see React Aria props through a symlinked package? Its `node_modules` skip must not hide the package.

## Work required

Do this in a throwaway git worktree, for example `git worktree add ../boondoggle-spike`, with a rough version of the final layout: move the components, theme, mocks and docs app into `packages/*` and `apps/docs`, add `pnpm-workspace.yaml`, and remove every `paths` and alias. Don't polish. Answer the six questions above, and re-run `tools/docs-perf/docs-perf.ts` against the worktree.

Record in `## Spike findings` in `backlog/monorepo/README.md`: for each question, the answer, and the exact config that worked (the `exports`, `imports` and `publishConfig` blocks, the `next.config.mjs` changes, and the CSS `@source` lines), so `monorepo-move-into-workspace` can copy them. Add the measured numbers beside the baselines, and a go or no-go.

Go means every question is answered yes with no alias, and edit-to-render is within 20% of baseline. If it is a no-go, set this ticket `blocked` with the reason and the best alternative you found. Do not carry on with the epic.

Remove the worktree when you are done. Don't commit spike code.

## Acceptance criteria

- [x] `## Spike findings` answers all six questions with evidence, and includes the working config snippets.
- [x] The measured numbers sit next to the baselines, and the README says go or no-go.
- [x] The spike used no tsconfig `paths` and no Vitest, Vite or Next alias for a workspace package.
- [x] The worktree is removed, and no spike code is committed.
- [x] `pnpm check` passes in the main checkout.

## Out of scope

- Moving files in the real checkout.
- CI, release-please and the deploy.
- Tuning the docs beyond what the spike needs.
