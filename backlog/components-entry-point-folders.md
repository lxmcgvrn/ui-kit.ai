---
title: Group the components source by entry point, one folder per component
status: done
priority: p2
type: refactor
size: m
---

## Context

`packages/components/src` is flat: about 100 entries, with each component's `.tsx`, its tests and its helpers side by side, plus shared `hooks/`, `styles/` and `types/` folders. Only the two subpath entries, `src/shiki/` and `src/react-hook-form/`, have folders. From now on we treat each entry point as a sub package, with its own folder, and give every component a folder of its own.

Read first:

- `packages/components/package.json`: `exports` (source, for dev) and `publishConfig.exports` (`dist`, once published).
- `packages/components/vite.config.mjs`: the library entries and `SERVER_MODULES`.
- `packages/components/vitest.config.mjs`: the test file globs.
- `eslint.config.mjs`: rules that name `packages/components/src/...` paths, including the `react-hook-form` import ban.
- `apps/docs/app/global.css` (`@source`), and the `PropsTable path='../../packages/components/src/<component>.tsx'` in about 74 docs pages.
- `apps/docs/AGENTS.md`, `CONTRIBUTING.md`, `packages/components/src/AGENTS.md` and `tools/docs-perf/docs-perf.ts`, which all describe or hard-code the layout.

## Work required

1. Create one folder per entry point under `src/`:
   - `src/components/` for the root entry (`.`), with its `index.ts` and `index.css` (`./style.css`).
   - `src/shiki/` for `./shiki`.
   - `src/react-hook-form/` for `./react-hook-form`.
2. Give every component its own folder in its entry's folder, with its tests beside it. For example, `src/components/button/button.tsx` and `src/react-hook-form/form-text-field/form-text-field.test.tsx`. Use `git mv`, so history follows each file.
3. Put supporting code in `lib/`:
   - Code used by one component goes in that component's folder, for example `src/components/pagination/lib/get-page-items.ts`.
   - Code shared by several components goes in its entry's folder: `src/components/lib/`, `src/shiki/lib/` (for example `highlight.tsx`) or `src/react-hook-form/lib/`. Today's `hooks/`, `styles/` and `types/` keep their grouping inside the root `lib/`.
   - Code a sub package shares with the root, such as `code-highlighter.ts` and `split-lines.ts`, lives in `src/components/lib/`. A sub package may import from `src/components/`; `src/components/` never imports from a sub package.
4. Point each entry's `index.ts` at the new paths. Don't add a barrel `index.ts` per component folder.
5. Update every path that names the old layout:
   - `package.json` `exports` and `publishConfig.exports`, keeping the same specifiers.
   - Vite entries, `SERVER_MODULES` and the `"use client"` banner logic.
   - Vitest globs, and the ESLint rules, including the ban on importing `react-hook-form` outside `src/react-hook-form/`.
   - The globs in the legacy suites in `src/__tests__/`, which stay where they are.
   - Every docs `PropsTable` path, and `tools/docs-perf`.
6. Describe the layout and the `lib/` convention in `packages/components/src/AGENTS.md`, `CONTRIBUTING.md` and `apps/docs/AGENTS.md`.

## Acceptance criteria

- [x] `src/` holds `components/`, `shiki/`, `react-hook-form/`, `__tests__/` and `AGENTS.md`, and nothing else.
- [x] Every component that an entry exports lives at `src/<entry>/<name>/<name>.tsx`, with its tests beside it. Apart from `index.ts` (and the root's `index.css`), an entry's folder holds only component folders and `lib/`.
- [x] Nothing in `src/components/` imports from `src/shiki/` or `src/react-hook-form/`.
- [x] `git log --follow` on a moved file, such as `src/components/button/button.tsx`, shows its history from before the move.
- [x] Each entry exports the same names as before: compare the `Object.keys` of each entry's import from before and after the move.
- [x] The published specifiers are unchanged (`.`, `./shiki`, `./react-hook-form`, `./style.css`), and `pnpm smoke:pack` passes.
- [x] `pnpm check` and `pnpm build` pass, and a docs component page renders its props table under `pnpm dev`.
- [x] The three docs files above describe the layout and the `lib/` convention.

## Out of scope

- Renaming components, files or subpaths, or changing what an entry exports.
- Splitting the sub packages into separate npm packages.
- Converting the legacy `src/__tests__/` suites to co-located browser tests.
- Changing the docs app's own folder layout.
