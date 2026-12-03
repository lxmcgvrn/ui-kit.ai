---
title: Serve llms.txt and llms-full.txt from the docs pages
status: done
priority: p2
type: feat
size: s
---

## Context

Agents can read the docs HTML, but they have no index to start from and no single file with everything in it. [llms.txt](https://llmstxt.org) is the convention for both: `/llms.txt` lists every page with a link and a one-line summary, and `/llms-full.txt` holds the full text. Both should come for free from the docs pages, with no per-page work, and cost the dev server nothing.

The pattern already exists: `apps/docs/app/search.json/route.ts` is a route handler with `dynamic = 'force-static'`, built from `getPages()` and `readSource()` in `apps/docs/lib/pages.ts`. With `output: 'export'`, the build writes it out as a static file. In dev, Next compiles a route only when it is requested, so a page load never pays for it. `ComponentPreview` (`apps/docs/components/component-preview.tsx`) shows how an example's source is read from `apps/docs/components/examples/<name>.tsx`.

Read those three files, and the docs speed rules in `backlog/monorepo/README.md`.

## Work required

1. Add `SITE_URL` to `apps/docs/lib/site.ts` (today `https://ui-kit.ai`), so links in the files are absolute and a rename changes one line.
2. Add `apps/docs/app/llms.txt/route.ts`, `force-static`, returning `text/plain`. It has an H1 with the site name, a blockquote summary, and H2 sections (guides, then components), each listing `- [Title](absolute URL): description` for every page from `getPages()`.
3. Add `apps/docs/app/llms-full.txt/route.ts`, the same way. It concatenates every page's MDX in `getPages()` order, under its title and URL. It drops the frontmatter and `import` lines, and replaces each `<ComponentPreview name='…'>…</ComponentPreview>` with the example's source in a fenced `tsx` block.
4. Keep both routes cheap: they import only `node:fs`, `node:path` and `#lib/pages` (or a helper beside it), and do no work at module scope. No MDX compiler, Shiki, TypeScript language service or props tooling.
5. Mention `/llms.txt` and `/llms-full.txt` in one line on the docs introduction page.

## Acceptance criteria

- [x] `pnpm build` writes `apps/docs/out/llms.txt` and `apps/docs/out/llms-full.txt`.
- [x] `grep -c '^- \[' apps/docs/out/llms.txt` equals `find apps/docs/app/docs -name page.mdx | wc -l`, so every page is listed, and each link is absolute.
- [x] `llms-full.txt` contains the source of an example, for example `function TooltipPlacement`, and contains no `<ComponentPreview` and no `import` line from the examples.
- [x] A new `page.mdx` appears in both files with no other change, because both read `getPages()`.
- [x] Neither route imports anything beyond `node:fs`, `node:path` and the pages helper.
- [x] `pnpm exec docs-perf` timings stay within noise of the baseline in `backlog/monorepo/README.md`.
- [x] `pnpm check` passes.

## Out of scope

- A markdown file per page. It would need a dynamic `[...slug]` route, which the docs rules forbid, or a route per page.
- Props tables in `llms-full.txt`: `<PropsTable>` stays as written, and the HTML page has the rendered table.
- An MCP server, and changing the domain or the site name.
