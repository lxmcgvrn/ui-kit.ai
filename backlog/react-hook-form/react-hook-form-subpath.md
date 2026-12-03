---
title: Publish the React Hook Form components from a subpath
status: todo
priority: p2
type: feat
size: m
depends_on: [monorepo-docs-and-guides]
---

## Context

Ten files make up the integration: `form.tsx`, `form-text-field.tsx`, `form-number-field.tsx`, `form-select.tsx`, `form-combo-box.tsx`, `form-radio-group.tsx`, `form-checkbox-group.tsx`, `form-switch.tsx`, `form-submit-button.tsx` and `form-reset-on-submit.tsx`, with a `.test.tsx` beside most of them. They are exported from the main `index.ts`, and `react-hook-form` is a hard `dependency`.

Read `backlog/react-hook-form/README.md` for the decisions, then `packages/components/package.json`, the Vite library config, `packages/components/src/index.ts`, `eslint.config.mjs`, and `tools/smoke-pack`. The monorepo epic's README (`## Spike findings`) says how the package exposes source in dev and `dist` once published: the new subpath needs both.

## Work required

1. `git mv` the ten files and their tests into `packages/components/src/react-hook-form/`, keeping the file names. Fix their relative imports of the base components.
2. Add `src/react-hook-form/index.ts` exporting the ten components and their prop types, and remove those exports from `src/index.ts`.
3. Add the folder's `index.ts` as a second entry of the Vite library build, so it emits `dist/react-hook-form/index.js` and its types. Check that it imports the shared chunks and does not carry its own copy of `Input` or `TextField`, and that `react-hook-form` stays external.
4. Add the `./react-hook-form` export for both the dev (source) and published (`dist`) shapes of the package.
5. In `packages/components/package.json`, move `react-hook-form` out of `dependencies` into `peerDependencies` as `^7`, mark it optional under `peerDependenciesMeta`, and keep it in `devDependencies` at today's pinned version.
6. Add an ESLint `no-restricted-imports` rule that bans `react-hook-form` everywhere except `packages/components/src/react-hook-form/**`.
7. Extend the smoke test: the packed tarball installed without `react-hook-form` can import the main entry, and installed with it can import `Form` and `FormTextField` from the subpath.
8. Add `react-hook-form` as a dependency of `apps/docs`. Change every docs example, docs component and `Usage` code block that imports a `Form*` component to import from `@ui-kit.ai/components/react-hook-form`.

## Acceptance criteria

- [ ] `packages/components/src/index.ts` exports no `Form*` component, and `grep -rln "react-hook-form" packages/components/src` lists only files under `src/react-hook-form/`.
- [ ] `react-hook-form` is an optional `peerDependency` (`^7`) and a `devDependency` of the library, and is gone from its `dependencies`.
- [ ] The ESLint rule fails when a file outside the adapter folder imports `react-hook-form`.
- [ ] `pnpm smoke:pack` passes, covering the install without `react-hook-form` and the install with it.
- [ ] `dist/react-hook-form/index.js` exists, and the tarball has no second copy of a base component.
- [ ] `pnpm check` and `pnpm build` pass, and a docs page with a form example renders under `pnpm dev`.
- [ ] The commit message body starts with `BREAKING CHANGE:` and names the new import path, so release-please records it.

## Out of scope

- Documenting the integration on the component pages (the next ticket).
- Renaming the components or the subpath.
- A shared hook for the adapters, a deprecation shim on the main entry, or other form libraries.
