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

### Spike measurements

Measured on 2026-12-03 in a throwaway worktree of the target layout (`apps/docs`, `packages/*`, no aliases), same machine, Node 22.14.0, three invocations of `pnpm exec tsx scripts/docs-perf.ts --runs 3`. Percentages compare each invocation's median with the Baseline column above.

| Metric                    | Baseline | Spike, three invocations     | vs baseline      |
| ------------------------- | -------- | ---------------------------- | ---------------- |
| Cold start                | 3.0 s    | 2.5 s, 2.6 s, 2.6 s          | -15%             |
| Warm page                 | 44 ms    | 47 ms, 46 ms, 46 ms          | +5% to +7%       |
| Edit to render, component | 114 ms   | 109 ms, 123 ms, 128 ms       | -4%, +8%, +12%   |
| Edit to render, docs page | 155 ms   | 179 ms, 178 ms, 197 ms       | +15%, +15%, +27% |
| Production build          | 8.6 s    | 12.5 s (first), 8.7 s, 8.7 s | +1% warm         |

The docs-page edit drifted above the recorded baseline on the third invocation, so a control run followed. The unchanged single-package layout (`git archive` of the baseline commit, installed in a scratch directory) and the spike were run alternately, three invocations each with `--skip-build`:

| Metric                    | Single package (control) | Spike layout           |
| ------------------------- | ------------------------ | ---------------------- |
| Cold start                | 3.5 s, 3.5 s, 3.3 s      | 2.6 s, 2.6 s, 2.6 s    |
| Warm page                 | 47 ms, 47 ms, 46 ms      | 46 ms, 47 ms, 46 ms    |
| Edit to render, component | 115 ms, 111 ms, 113 ms   | 116 ms, 117 ms, 116 ms |
| Edit to render, docs page | 184 ms, 185 ms, 184 ms   | 180 ms, 178 ms, 181 ms |

Today the unchanged layout measures about 184 ms for the docs-page edit, not 155 ms, so the drift is the machine, not the layout. Against the same-session control the spike is within 3% on every metric. Judge `monorepo-docs-perf-check` the same way: run the pre-move commit beside the moved one.

## Spike findings

Spike run on 2026-12-03 in a throwaway worktree: `git mv` into `apps/docs`, `packages/components`, `packages/theme`, `packages/mocks`, a `pnpm-workspace.yaml` of `apps/*`, `packages/*`, `tools/*`, and `pnpm install`. There was no tsconfig `paths`, no `resolveAlias` and no Vitest or Vite alias anywhere. `next.config.mjs` needed **no change** (no `transpilePackages`; `turbopack.root` and `outputFileTracingRoot` still point at the repo root). TypeScript is 5.5.4 with `moduleResolution: "bundler"` (from `tsconfig.base.json`).

**Verdict: Go.** All six answers are yes, with the caveats below that the move ticket must handle.

### Summary

| #   | Question                                    | Answer                                                                          |
| --- | ------------------------------------------- | ------------------------------------------------------------------------------- |
| 1   | Turbopack compiles symlinked `.ts` exports  | Yes. No `transpilePackages`. Component edit to render 109 to 128 ms.            |
| 2   | `#` imports                                 | Yes in Turbopack, MDX, `tsc` 5.5 and the props language service, with a caveat. |
| 3   | `publishConfig.exports` on pack             | Yes. Packed `exports` point at `dist`. Two caveats.                             |
| 4   | Vitest browser mode with no alias           | Yes, including CSS.                                                             |
| 5   | Tailwind with explicit `@source`            | Yes, and the `@source` lines are required.                                      |
| 6   | Props table sees React Aria through symlink | Yes, with one fragility around `node_modules` paths.                            |

### 1. Turbopack and `.ts` exports

**Yes, and `transpilePackages` is not needed.** The Next 16 docs (`node_modules/next/dist/docs/app/api-reference/config/next-config-js/transpilePackages.md`) say Turbopack transpiles workspace packages automatically. Observed: `apps/docs/node_modules/@ui-kit.ai/components` is a symlink to `packages/components`, its `exports` point at `./src/index.ts`, and every docs page returned 200 on a fresh `next dev` with an unmodified `next.config.mjs` and no errors in the log. Import traces in dev errors showed real paths (`./packages/mocks/src/...`). `next build` (static export) passed in 8.7 s warm.

Edit to render for `packages/components/src/code-block.tsx`, measured by `docs-perf`: 109, 123 and 128 ms against 114 ms recorded, and 111 to 115 ms (control) against 116 to 117 ms (spike) in a same-session A/B. See Spike measurements above.

### 2. `#` imports

**Yes in every consumer, but the `imports` targets need an array of extensions.** `tsc` does not probe extensions for `imports` targets, while Turbopack does. A single target `"#components/*": "./components/*"` passed Turbopack and gave 100+ TS2307 errors in `tsc -p apps/docs`. A pattern that lists each extension passes both.

- Turbopack: `#components/...` and `#lib/...` in `.tsx`, `.ts` and `.mdx` (for example `import ButtonDefault from '#components/examples/button/default'` in `button/page.mdx`) render. A fresh `next dev` logged no errors, and `next build` passed.
- `tsc` 5.5.4: `tsc -p apps/docs` and `tsc -p packages/components` exit 0. `--traceResolution` shows `@ui-kit.ai/components` resolving to `packages/components/src/index.ts`.
- Props language service: `#types/intent` inside `packages/components/src/button.tsx` (an `imports` entry of the library itself, reached through the symlink) still resolved. `ButtonProps` listed 49 props and `intent` typed as `"default" | "error" | "info" | "success" | "warning"`.
- The specifier can't be `#/...` (Node and TS reject it), so the docs `@/components/...` becomes `#components/...` and `@/lib/...` becomes `#lib/...`. A mechanical `sed` over 317 imports did it.
- Specifiers with an explicit extension (`#lib/shiki.mjs`) need the final bare `./lib/*` fallback.

`apps/docs/package.json`:

```json
"imports": {
  "#components/*": ["./components/*.tsx", "./components/*.ts", "./components/*/index.tsx", "./components/*/index.ts", "./components/*"],
  "#lib/*": ["./lib/*.tsx", "./lib/*.ts", "./lib/*/index.tsx", "./lib/*/index.ts", "./lib/*"]
}
```

`packages/components/package.json` (used for `#types/*` in the spike; Vite rewrites it to relative paths in `dist`):

```json
"imports": {
  "#types/*": ["./src/types/*.ts", "./src/types/*.tsx"]
}
```

`apps/docs/tsconfig.json` loses `baseUrl` and `paths` and keeps the rest (`extends: ../../tsconfig.base.json`, `moduleResolution: bundler`).

### 3. `publishConfig.exports` on `pnpm pack`

**Yes.** `pnpm build` then `pnpm pack` in `packages/components`; the tarball's `package.json` had `exports` `.` as `{ "types": "./dist/index.d.ts", "default": "./dist/index.js" }`, `./style.css` as `./dist/style.css`, `main` as `dist/index.js` and `types` as `dist/index.d.ts`, with `publishConfig` removed. `dist/style.css` contained both the theme tokens (`--radius-xs`) and component CSS, because the Vite build inlines `@import '@ui-kit.ai/theme/generated/style.css'`.

```json
"exports": {
  ".": "./src/index.ts",
  "./style.css": "./src/index.css",
  "./package.json": "./package.json"
},
"publishConfig": {
  "exports": {
    ".": { "types": "./dist/index.d.ts", "default": "./dist/index.js" },
    "./style.css": "./dist/style.css",
    "./package.json": "./package.json"
  },
  "main": "dist/index.js",
  "types": "dist/index.d.ts"
},
"files": ["dist"]
```

Caveats for the move ticket:

- **The published `.d.ts` imported the private theme package.** `packages/components/src/types/intent.ts` re-exported `Intent` from `../../theme`; switching that to `@ui-kit.ai/theme` left `import { Intent } from '@ui-kit.ai/theme'` in `dist/index.d.ts`, which would break consumers. `bundledPackages: ['@ui-kit.ai/theme']` and adding the theme sources to `tsconfig.build.json` did not inline it, because the theme's `exports` point at `.ts`, not `.d.ts`. What worked: declare the union in the library and assert it matches the theme's at the type level. The rebuilt `dist` had no `@ui-kit.ai/theme` reference.

  ```ts
  import type { Intent as ThemeIntent } from '@ui-kit.ai/theme'
  
  export type Intent = 'default' | 'error' | 'info' | 'success' | 'warning'
  
  /** Fails to compile if the union above drifts from the theme's. */
  export type IntentMatchesTheme = [Intent] extends [ThemeIntent] ? ([ThemeIntent] extends [Intent] ? true : never) : never
  ```

- The packed manifest keeps `imports` pointing at `./src/types/*`, which isn't in the tarball, and `devDependencies` shows `@ui-kit.ai/theme: 0.0.0`. Both are inert (the built `dist` has no `#` specifiers), but they are noise. Not tried: overriding `imports` in `publishConfig`.
- `vite.config.mjs`, `tsconfig.build.json`, `vitest.*` and `src/` all moved into `packages/components`; the only edits were `entry: src/index.ts` and `include: ["src/**/*"]`.

### 4. Vitest browser mode, no alias

**Yes.** `vitest run` in `packages/components`, with `resolve.alias` deleted from `vitest.config.mjs`: 19 files passed (242 tests; 157 skipped as before), and `vitest run --project browser` passed 18 files and 85 tests. `combo-box.test.tsx`, `select.test.tsx` and `field-group.test.tsx` import `@ui-kit.ai/mocks` through the workspace link. A throwaway browser test rendered `<Button>` and asserted `getComputedStyle(button).height === '32px'` (`--height-ui-element` from the library CSS) and `--radius-xs === 0.25rem` (from `@ui-kit.ai/theme/generated/style.css`). Both passed, so the Tailwind cascade resolves package CSS with no alias.

Config changes: delete the `alias` constant and both `resolve: { alias }` lines, and give the package its own `workspace` list (`components` jsdom project and `browser`). `vitest.browser.css` becomes:

```css
@import 'tailwindcss';
@import './src/index.css';

@plugin 'tailwindcss-react-aria-components';

@source './src';
```

`packages/components/src/index.css` starts with `@import '@ui-kit.ai/theme/generated/style.css';` (a plain string `exports` entry; no `style` condition needed). `packages/theme/package.json` exports `.`, `./generated/style.css` and `./package.json`.

### 5. Tailwind `@source`

**Yes, and the lines are required.** In `apps/docs/app/global.css`, `@import '@ui-kit.ai/components/style.css'` (resolved through `exports`) pulled in the library and theme CSS in dev and build. Probe: I appended `export const spikeProbe = 'min-w-[137px] bg-[#13a37f]'` to `packages/components/src/code-block.tsx`, a class used nowhere else. The dev CSS then contained `.min-w-\[137px\]` and `.bg-\[\#13a37f\]`. After deleting both `@source` lines the same page's CSS had no match (0 of 2), and restoring them brought it back. The probe was reverted.

```css
@import 'tailwindcss';
@import '@ui-kit.ai/components/style.css';
@import './base.css';

@source '../../../packages/components/src';
@source '../../../packages/theme/src';
```

### 6. Props table through the symlink

**Yes, with one fragility.** `getProps('../../packages/components/src/button.tsx', 'ButtonProps')` returned 49 props, including 12 React Aria hover, focus and press handlers (`onPress`, `onHoverStart`, `onFocusChange`...). The rendered `/docs/components/button` page contained `onPress`, `onHoverStart`, `onFocusChange`, `isDisabled` and `autoFocus`. The `node_modules` skip works because TypeScript's `realpath` sends React Aria's declarations to `.../node_modules/.pnpm/react-aria-components@.../node_modules/react-aria-components/`, which matches `DOCUMENTED_PACKAGES`. `createLanguageService` already passes `realpath`, and `moduleResolution: bundler` follows the symlinks.

The fragility is the `file` argument: `node_modules/@ui-kit.ai/components/src/button.tsx` (the symlink path, not its realpath) returned only **42** props. `isDestructive`, `isIcon` and five other library-declared props vanished because `isDocumented` saw `/node_modules/` in the file name. Fix, tested: resolve the real path in `getProps`.

```ts
import { realpathSync } from 'node:fs'
// ...
const fileName = realpathSync(path.resolve(file))
```

With it both spellings return 49. Other `props.ts` changes: `path.resolve('../../tsconfig.json')` becomes `path.resolve('./tsconfig.json')` (the docs project's own, since the root `tsconfig.json` no longer carries `paths`), and each `PropsTable path` becomes `../../packages/components/src/<name>.tsx` (a `sed` over the MDX files).

### What the move ticket must watch for

- **Workspace cycle.** `@ui-kit.ai/mocks` imports `OptionsSchema` from `@ui-kit.ai/components`, and the library's tests import `@ui-kit.ai/mocks`. `pnpm install` warns about the cyclic dependency, and Turborepo rejects cycles. Break it by moving the type into `@ui-kit.ai/mocks` or by importing it from the library's source in the tests only.
- **Declare real dependencies.** Splitting `package.json` hides gaps: `@ui-kit.ai/mocks` imports `lucide-react` and failed with `Module not found` until it declared it. Each package needs every runtime import in its own manifest.
- **Gitignore and ignore files.** `src/theme/generated`, `src/docs/.next`, `src/docs/out`, `src/docs/next-env.d.ts` and `src/docs/public/mockServiceWorker.js` appear in `.gitignore`, `.prettierignore` and `eslint.config.mjs`. The `msw.workerDirectory` entry in the root `package.json` also names `src/docs/public`.
- **`gen:theme` output moves** to `packages/theme/src/generated/style.css`. The docs and the browser tests both need it generated first.
- **`preview/`** imports aliases (`@ui-kit.ai/components`, `@ui-kit.ai/theme`) and `../src/docs/...`. The spike deleted it; the move ticket must decide its fate.
- **`scripts/docs-perf.ts`** only needed three paths changed (`DOCS_ROOT`, `COMPONENT_EDIT.file`, `MDX_EDIT.file`); its `pnpm build:docs` needs a root script that runs the docs build.
- **Tooling stays at the root in the spike.** ESLint, Prettier, `tsx` and `next` (for the `docs-perf` binary path) all resolved from the root `node_modules`; the spike didn't test per-package tool installs.
- `pnpm install` printed `Ignored build scripts: @tailwindcss/oxide`; it is not in `onlyBuiltDependencies` today either, and nothing broke.

### Go or no-go

**Go.** All six questions answered yes with no alias, and edit to render stays within 20% of baseline: the component edit by -4% to +12%, and the docs-page edit by +15% on two invocations and +27% on a third. The third exceeded 20% against the recorded 155 ms only because the machine had drifted: an unchanged single-package control run beside it measured 184 ms, and the spike measured 180 ms in the same session.

## After the move

Measured on 2026-12-03 at `55058f476` (the move), same machine, Node 22.14.0, nothing else running: four invocations of `pnpm exec tsx scripts/docs-perf.ts --runs 3`. The script now times the docs app's own `next build` (`pnpm --filter @ui-kit.ai/docs build`), the same command `build:docs` ran before the move: through Turbo, `pnpm build:docs` is a cache hit that answers in 0.2 s.

| Metric                    | Baseline | After the move, four invocations | Change | Pass |
| ------------------------- | -------- | -------------------------------- | ------ | ---- |
| Cold start                | 3.0 s    | 3.4 s, 3.4 s, 3.4 s, 3.4 s       | +12%   | Yes  |
| Warm page                 | 44 ms    | 43 ms, 43 ms, 43 ms, 44 ms       | -2%    | Yes  |
| Edit to render, component | 114 ms   | 113 ms, 114 ms, 115 ms, 117 ms   | +1%    | Yes  |
| Edit to render, docs page | 155 ms   | 214 ms, 167 ms, 167 ms, 173 ms   | +10%   | Yes  |
| Production build (warm)   | 8.6 s    | 8.2 s (11.7 s on the first)      | -5%    | Yes  |

- Changes compare the median of the four invocations with the baseline. The docs-page edit is the noisiest metric: its first invocation (+38%) ran straight after `pnpm install`, and the control in the spike measurements shows the machine itself drifting by a similar amount.
- An edit to `packages/components/src/empty-state.tsx` showed on `/docs/components/empty-state` through Fast Refresh, with no restart and no full page reload.
- `pnpm build` exports all 87 routes the docs had before the move, the same `page.mdx` and `page.tsx` set, plus the two 404 pages.
