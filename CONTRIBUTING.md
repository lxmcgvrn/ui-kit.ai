# Contributing to ui-kit.ai

## Getting started

You need Node 22 (`nvm use` reads `.nvmrc`) and pnpm 10, which Corepack picks from `packageManager`.
`pnpm install` stops with a message on any other Node major.

```sh
pnpm install
pnpm --filter @ui-kit.ai/components exec playwright install chromium
pnpm check
pnpm dev
```

The second command downloads the Chromium that the library's browser tests run in. Run it once per
machine, and again when the `playwright` version changes. `pnpm check` runs every check, and
`pnpm dev` serves the docs site at http://localhost:3000. Neither needs a build first.

## Backlog

Planned work lives in `backlog/`, one markdown ticket per file. `pnpm check:backlog` lints them, and
`backlog/README.md` has the format and the protocol for working through them. `pnpm install` points
git at `.githooks`, whose pre-commit hook runs that lint and a Prettier check on staged files.

## Structure

`pnpm-workspace.yaml` lists three groups of packages.

| Path                  | What it is                                                                                                |
| --------------------- | --------------------------------------------------------------------------------------------------------- |
| `apps/docs`           | The documentation site (Next.js and `@next/mdx`, static export to `apps/docs/out`).                       |
| `packages/components` | `@ui-kit.ai/components`, the published library, built with Vite. It has the browser tests.                |
| `packages/mocks`      | `@ui-kit.ai/mocks`: fixtures, and the demo API: its OpenAPI spec, SDK and MSW handlers. Private.          |
| `tools/*`             | Packages for managing the repo, each with a `bin`: `backlog`, `smoke-pack`, `docs-perf` and `css-weight`. |

`backlog/` stays at the repo root as data, which the `backlog` tool reads.

How the packages relate:

- The docs app depends on the library and the mocks. The library depends on the mocks for its
  tests. Only the library is published.
- Every package keeps its own `package.json`, with every runtime import declared. A package never
  reaches into another one by relative path.
- ESLint and Prettier run once from the root. `tsconfig.base.json` holds the shared compiler
  options, and each package's `tsconfig.json` extends it.

Inside the library, `packages/components/src` has one folder per entry point, each treated as a
sub package: `components/` (the root entry, `.`, and `./style.css`), `shiki/` and
`react-hook-form/`. Each entry has an `index.ts` and one folder per component, such as
`components/button/button.tsx`, with its test beside it. There is no `index.ts` per component.

Code for one component sits in that component's folder, such as
`components/pagination/lib/get-page-items.ts`. Code shared across components and entries sits
beside the entries: `src/lib/` (with `hooks/` and `types/`) and `src/styles/`, for shared `tv()`
styles. Code for one sub package stays in its own `lib/`, as `shiki/lib/highlight.tsx` does. A sub
package may import from `components/`, and `components/` never imports from a sub package. The
legacy suites stay in `src/__tests__/`.

The demo API is described once, in `packages/mocks/openapi.yaml`. The mocks package's `gen` task
generates its types, a fetch SDK, Zod schemas and React Query options from it with Hey API, into the
git-ignored `src/generated`. The package exports the SDK and query options as `@ui-kit.ai/mocks/sdk`,
and its MSW handlers, typed and validated from the same spec, as `handlers`. To change the API,
edit the spec, run `pnpm turbo run gen`, then update the handler.

The docs app wraps every page in one React Query provider (`@ui-kit.ai/examples/providers`), and points the SDK at a `fetch` that
starts the mock service worker on the first request (`@ui-kit.ai/mocks/browser`). Demos call
`useQuery(listStocksOptions(...))` and know nothing about the mock.

Every docs page is a static route, `apps/docs/app/docs/**/page.mdx`, and every demo lives in
`packages/examples`. The sidebar, search index and prev/next links read each page's
`title` and `description` frontmatter (`apps/docs/lib/pages.ts`). Leading pages are ordered there;
the rest sort by URL.

### Rules

- **No tsconfig `paths`, and no alias for a workspace package** in Vitest, Vite or Next config.
  Packages resolve through the `exports` in their `package.json`. Aliases within one package use
  `package.json` `imports`: the docs app writes `#components/...` and `#lib/...`, and the library
  writes `#types/...`. Each `imports` entry lists every extension, because `tsc` does not probe
  for them.
- **Packages are just-in-time in dev.** The library and mocks export TypeScript source, so
  editing a component shows up in the docs with no build step in between. Only the library
  publishes, and its `publishConfig` swaps `exports` to `dist` when it is packed.
- **`apps/docs/app/global.css` keeps explicit `@source` lines** that point at the library and
  examples source. Tailwind does not scan outside the app or follow symlinks, so a new package that
  holds classes needs a line there.
- **Never add a dynamic `[...slug]` docs route.** In dev, Next re-imports a dynamic route in a
  fresh process on every request.
- **Never `rm -rf .next` in `apps/docs`.** Someone may have `pnpm dev` running on it.
- **Keep the props filter working.** A props table lists only props declared in this library or in
  React Aria, so the `node_modules` skip in `apps/docs/lib/props.ts` must not hide a symlinked
  workspace package.
- **Use `git mv`** to move files, so history follows them.

## Development Workflow

- `pnpm dev` - generate the theme CSS, then run the docs site at http://localhost:3000. It runs
  `next dev` directly, not through Turborepo
- `pnpm build` - generate the theme, build the library (`packages/components/dist`) and the docs
  export (`apps/docs/out`). Turborepo caches each task in `.turbo`
- `pnpm check` - run every check: Prettier, ESLint, `tsc` in each package, the backlog lint, the CSS
  weight and each package's tests
- `pnpm fix` - autofix formatting and lint issues
- `pnpm smoke:pack` - build the library, pack it, install the tarball into a scratch project, then
  import and type-check it

- `pnpm update:css-weight` - measure the CSS the library ships and write the baseline

`check:css-weight` builds the library and compiles the stylesheet a consumer writes, with Tailwind
scanning the build's JS as the installation docs' `@source` does. It compares the minified size
with `tools/css-weight/baseline.json`, and reports a fixed cost (preflight and theme) and each
component's utilities on top. Any change fails the check, so every CSS weight change shows up in
review: update the baseline and commit it.

`smoke:pack` is the guard-rail for the published dependency list. In the workspace a runtime
import that should be a `dependency` resolves fine even if it is only a `devDependency`. A real
install from the tarball has no such safety net.

The default theme, `packages/components/src/theme/theme.gen.css`, is generated from Tailwind's
palette and is not checked in. Turborepo's `gen` task runs before anything that needs it.

### Visual tests

Every example in `packages/examples/src` has a screenshot test. Run `pnpm test:visual` before you
merge a change that could alter how a component looks. It is not part of `pnpm check`.

The references are Chromium screenshots made on macOS, so run the tests on a Mac. They live in
`packages/examples/src/__screenshots__/`, next to the test file, and are committed. A failed
test writes the actual and diff images to `packages/examples/.vitest-attachments/`.

If a change is meant to alter how an example looks, update the references and look at each
changed image before you commit it:

```sh
pnpm --filter @ui-kit.ai/examples test:visual:update
```

A new example gets its test and its reference this way, with no other change.

### Adding a tool

A tool is a package under `tools/<name>`: private, with a `bin`. Add it to the root
`devDependencies` as `workspace:*` so its bin is on the path, and give it its own `tsconfig.json`
so ESLint can type-check it. A tool that looks for repo files finds the root by walking up to
`pnpm-workspace.yaml`.

## Adding a component to the docs

A page's MDX lives in the docs app, its demos in `packages/examples`, and the component source in
the library.

1. Export a `<Component>Props` **interface** from `packages/components/src/components/<component>/<component>.tsx`,
   declared directly above the component, with a doc comment on every member. That is what the
   props table is generated from. Prefer `interface X extends Y {}` over a type alias, and give any
   generic parameter a default (`<T extends object = object>`) so it can be resolved by bare name.
2. Add demo files under `packages/examples/src/<component>/<variant>.tsx`, each with
   `'use client'` and a default export.
3. Add the page at `apps/docs/app/docs/components/<component>/page.mdx` with `title` and
   `description` frontmatter. It joins the sidebar, search and pager on its own.
4. Import each demo from the examples package
   (`import Demo from '@ui-kit.ai/examples/<component>/<variant>'`) and wrap it in
   `<ComponentPreview name='<component>/<variant>'>`, where `name` is the demo's path under
   `packages/examples/src`, without the extension.
5. Render the props table with
   `<PropsTable name='<Component>Props' path='../../packages/components/src/components/<component>/<component>.tsx' />`.
   That path resolves from `apps/docs`, so it points at the library source. It lists props declared
   in the library or React Aria; inherited React DOM attributes stay on the type but out of the
   docs.
6. Add a tile to `apps/docs/app/(home)/tiles.tsx`. The homepage shows every component, and
   `pnpm check` and the docs build fail when one has no tile.

## Commits and Releases

- This project follows [Conventional Commits](https://www.conventionalcommits.org/)
- Format: `type(scope): message` (e.g., `feat(button): add size variants`)
- Automated releases are generated based on commit messages
- release-please tracks only `packages/components`, so a commit that touches only the docs, a tool
  or the backlog does not bump the library. Docs-only commits no longer need a `docs:` prefix to
  avoid a release

## Pull Request Process

1. Create a branch with format `type/description` (e.g., `feat/button-variants`)
2. Make your changes
3. Ensure checks pass: `pnpm check`
4. Submit a pull request
