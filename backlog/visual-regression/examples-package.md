---
title: Move the docs examples into an examples package
status: done
priority: p2
type: refactor
size: m
---

## Context

The examples live in `apps/docs/components/examples/<component>/<example>.tsx`: 286 files across 74 components. Each one has `'use client'` and a default export. About 75 docs pages import them as `#components/examples/<component>/<example>`. `apps/docs/components/component-preview.tsx` reads each example's source from that folder, to show it under the demo.

None of the examples import code local to the docs app. The only local import is a sibling `./palette` file in the color examples. Some examples fetch from the mock API. They rely on the docs' `QueryProvider` (`apps/docs/components/providers/query-provider.tsx`), which starts MSW through `@ui-kit.ai/mocks/browser` with `/mockServiceWorker.js`.

Read the epic's `README.md`, then `packages/mocks/package.json` (the shape to copy), `apps/docs/app/layout.tsx`, `apps/docs/app/global.css`, `apps/docs/AGENTS.md` and `CONTRIBUTING.md`.

## Work required

1. Create `packages/examples` as the private package `@ui-kit.ai/examples`, shaped like `packages/mocks`:
   - `exports` map `@ui-kit.ai/examples/<component>/<example>` to `src/<component>/<example>.tsx`;
   - `tsconfig.json`, a `check:tsc` script, and the dependencies the examples import.
2. `git mv` the examples, and their helpers such as `palette`, into `packages/examples/src/`, keeping the `<component>/<example>` paths.
3. Move `QueryProvider` into the package as the one provider the examples need, together with `ShikiProvider`. The docs layout and the visual tests both use it. `ThemeProvider` and the router provider stay in the docs app, since they depend on Next.
4. In the docs app:
   - Add `@ui-kit.ai/examples` as a dependency.
   - Change every `#components/examples/...` import to `@ui-kit.ai/examples/...`.
   - Make `ComponentPreview` find the package through Node resolution, not a relative path.
   - Add a Tailwind `@source` line for the package to `app/global.css`.
5. Update `apps/docs/AGENTS.md` and `CONTRIBUTING.md`, which say where examples live and how to add one.

## Acceptance criteria

- [x] `apps/docs/components/examples/` is gone, and `packages/examples/src/` holds all 286 examples at the same `<component>/<example>` paths.
- [x] `git log --follow` on a moved example shows its history from before the move.
- [x] `grep -rn "#components/examples" apps/docs` finds nothing.
- [x] `pnpm check` and `pnpm build:docs` pass.
- [x] Under `pnpm dev`, a docs page renders its demo, its "View code" source, and a demo that loads mock data.
- [x] `apps/docs/AGENTS.md` and `CONTRIBUTING.md` say examples live in `packages/examples`.

## Out of scope

- Visual regression tests, which come in the next ticket.
- Renaming, rewriting or adding examples.
- Changing how the docs pages lay out demos.
