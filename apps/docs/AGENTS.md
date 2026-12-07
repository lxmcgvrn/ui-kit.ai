# Docs site

The documentation site for `@ui-kit.ai/components`: a **Next.js 16** app (App Router, Turbopack, MDX pages) that exports to static HTML in `out/`. Its demos import the library from `packages/components/src` by source, so edits show up with no build step. That folder has one sub folder per entry point (`components/`, `shiki/`, `react-hook-form/`), each with a folder per component and a `lib/` for supporting code.

## Next.js 16

APIs differ from Next.js 15 and earlier. Before using a Next.js API, read the docs for the installed version in `node_modules/next/dist/docs/` (start at `llms.txt`), not from memory.

## Commands

Run from the repo root.

- `pnpm dev`: generate the default theme, then serve the site at http://localhost:3000.
- `pnpm build:docs`: build the static export. It is safe to run beside `pnpm dev`, which writes to `.next/dev`.
- `pnpm check`: Prettier, ESLint, `tsc` in each package, the backlog lint and every package's tests.

Never delete `.next`: it holds the running dev server's output. `next-env.d.ts`, `.next/` and `out/` are generated.

This app is a workspace package. It reaches the library, the examples and the mocks through their `package.json` `exports`, with no tsconfig `paths` or aliases. Its own aliases are `imports` entries: `#components/...` and `#lib/...`. `CONTRIBUTING.md` has the rules.

## Layout

- `app/docs/**/page.mdx`: one static route per page. Frontmatter needs `title` and `description`; the sidebar, search and pager read them. Do not add a dynamic `[...slug]` route: on Next 15 it made every dev navigation slow.
- `packages/examples/src/<component>/<variant>.tsx`: demos, each with `'use client'` and a default export. They live in their own package, `@ui-kit.ai/examples`. A page imports one from `@ui-kit.ai/examples/<component>/<variant>` and shows it with `<ComponentPreview name='<component>/<variant>'>`.
- `<PropsTable name='<Component>Props' path='../../packages/components/src/components/<component>/<component>.tsx' />`: props read from the TypeScript source. A component of a sub package lives under `src/<entry>/<component>/` instead, such as `src/react-hook-form/form/form.tsx`. It lists props declared in this library or React Aria; inherited React DOM attributes stay out.
- `components/layout.tsx`: thin styled primitives for the page frame. `site-header.tsx`, `docs-page.tsx`, `table-of-contents.tsx`, `sidebar-nav.tsx` and `search.tsx` build on them.
- `lib/`: `pages.ts` (page list from frontmatter), `props.ts` (TypeScript language service) and `rehype-code-title.mjs` (a fence's `title="…"` onto its `pre`).
- **Code:** highlight with `@ui-kit.ai/components/shiki`. Server components pass `await highlight(source, lang)` to the library's `CodeBlock` or `CodeInline`; client demos pass `language` and rely on the `ShikiProvider` in `ExamplesProviders`, which the root layout mounts.

`CONTRIBUTING.md` has the steps for documenting a new component.

## Conventions

- **Readable pages:** everything on a page, including demo source, must be in the server-rendered HTML so agents and crawlers can read it. Avoid content that only exists after client-side rendering, such as lazily mounted tabs.
- **Tailwind sources:** `app/global.css` lists the library and examples source with explicit `@source` lines, because Tailwind doesn't scan outside the app. A new package that holds classes needs a line there.
- **Styling:** use library components and the theme's color scales. Write Tailwind inline in `className`. `tv` slots are forbidden by lint; for conditional styling use one `tv` call with `variants`.
- **Scrolling:** the page scrolls natively. Anything that scrolls inside a contained element, such as the sidebar, the table of contents, search results or a code block, uses the library's `ScrollArea`, never `overflow-auto`.
- **Dev singletons:** keep the TypeScript service on `globalThis`. Next re-runs server modules after every edit, and rebuilding them is slow. Packages Next keeps external, such as Shiki, keep their state without it.
- **Comments:** short one-line JSDoc, American English. `eslint-plugin-comment-slop` enforces length and wording.
