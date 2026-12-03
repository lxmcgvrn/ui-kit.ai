---
title: Add a page size selector to Pagination
status: done
priority: p2
type: feat
size: s
depends_on: [pagination-core]
---

## Context

`Pagination` takes a fixed `pageSize`. A consumer who wants to let people change it needs a part for that, and the root has to own the size as state, so every other part updates when it changes. The mock API already takes a `pageSize` (see `table-mock-api`).

Read `backlog/table/README.md`, then `packages/components/src/pagination.tsx` from the previous ticket, and `select.tsx` for the `Select` the part wraps.

## Work required

1. Make `pageSize` state on `Pagination`: `pageSize`, `defaultPageSize` and `onPageSizeChange`, controlled or uncontrolled like `page`.
2. Add `PaginationPageSize`: a labelled `Select` (default label "Rows per page", replaceable through children) offering the sizes in an `options` prop (default 10, 20 and 50). It reads and writes the root's size.
3. When the size changes, keep the first item that was on screen in view: the new page is `floor((page - 1) * oldSize / newSize) + 1`. `PaginationSummary` and `PaginationPages` follow.
4. Add docs on the `pagination` page: a full example with summary, pages and page size, and one without the page size selector, to show the parts compose either way. Add a `PropsTable` for the new part.

## Acceptance criteria

- [x] A test picks a new size in `PaginationPageSize`, and `onPageSizeChange` is called with it.
- [x] A test changes the size from the third page and sees the page become the one that still contains the first item that was on screen.
- [x] A test shows the summary text updating after a size change.
- [x] A `Pagination` without a `PaginationPageSize` works as before.
- [x] `PaginationPageSize` is exported from `index.ts`, in the same module, and the docs build with the new examples.
- [x] `pnpm check` and `pnpm build` pass.

## Out of scope

- Wiring a table to the mock API (the next ticket).
- Saving the chosen size between visits.
