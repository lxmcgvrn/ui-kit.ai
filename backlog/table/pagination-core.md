---
title: Add composable Pagination components
status: todo
priority: p2
type: feat
size: m
depends_on: [monorepo-docs-and-guides]
---

## Context

Pagination is only a hand-built row of `Button` elements in `apps/docs/components/examples/table/pagination.tsx`. It is static, and nothing in it works. React Aria has no pagination component, so this module is ours: wrappers over the library's `Button` that stay composable.

Read `backlog/table/README.md` for the decisions, then `packages/components/AGENTS.md` and how an existing compound module shares state between its parts. If one of `react-aria-components`' dependencies already offers a controlled-or-uncontrolled state hook (`useControlledState` in React Stately), use that. Otherwise write the few lines it needs.

## Work required

Add `packages/components/src/pagination.tsx`, with its test beside it, exporting these parts and their prop types from `index.ts`:

- `Pagination`: the root. It renders a `nav` with an accessible label, owns the state, and shares it through context. Props: `page`, `defaultPage` and `onPageChange` (1-based, controlled or uncontrolled), `pageSize` (default 10) and `total` (the number of items). Its children are the layout.
- `PaginationSummary`: text such as "11-20 of 100". Its default text can be replaced through children.
- `PaginationPrevious`, `PaginationNext`, `PaginationFirst` and `PaginationLast`: icon buttons that step or jump, disabled at the bounds. Their accessible labels have English defaults that a prop can override.
- `PaginationPages`: a button for each page. The current page has `aria-current='page'` and the primary variant. Gaps are ellipses, with a `siblingCount` prop (default 1), and the first and last page always show.
- A pure `getPageItems({ page, pageCount, siblingCount })` returning page numbers and ellipsis markers, which `PaginationPages` renders.

Then add a standalone `pagination` docs page under `apps/docs/app/docs/components/`, with a `PropsTable` per part and these examples: previous and next only, numbered pages, and first and last controls. The examples keep their state locally and show the controls and the summary, with no table. Page size comes in the next ticket, so the root only takes a fixed `pageSize` for now.

## Acceptance criteria

- [ ] `getPageItems` is tested for: few pages with no ellipsis, near the start, in the middle, near the end, and a single page.
- [ ] Tests press `PaginationNext`, `PaginationPrevious`, `PaginationFirst` and `PaginationLast` and see the page change, and see them disabled at the bounds.
- [ ] A test presses a page button and sees the page jump and `aria-current='page'` move.
- [ ] A test shows a controlled `Pagination` calling `onPageChange` without changing page by itself.
- [ ] The `Pagination` parts are exported from `index.ts`, and live in one module, `pagination.tsx`.
- [ ] The `pagination` page builds, and its examples' source appears in the built HTML.
- [ ] `pnpm check` and `pnpm build` pass.

## Out of scope

- The page size selector (the next ticket) and wiring a table to the mock API (the one after).
- Cursor-based or infinite pagination, and keeping the page in the URL.
