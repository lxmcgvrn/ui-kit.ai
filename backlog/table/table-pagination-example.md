---
title: Wire the table pagination example to the mock API
status: todo
priority: p2
type: docs
size: s
depends_on: [table-mock-api, pagination-core, pagination-page-size]
---

## Context

The "Pagination" section of the table docs page shows `apps/docs/components/examples/table/pagination.tsx`: three static rows and a hand-built row of buttons and a `Select` that do nothing. Now that `Pagination` and the mock `/stocks` endpoint can page and resize, the example can be real.

Read `backlog/table/README.md`, `apps/docs/AGENTS.md` for the docs rules, the `table/sorting` example from `table-sorting` if it has landed (for the loading pattern), and the `pagination` docs page.

## Work required

1. Rewrite `table/pagination` to fetch `/stocks` with `page` and `pageSize`, and render the rows in a `Table`. Compose `Pagination` underneath with `PaginationSummary`, `PaginationPages` and `PaginationPageSize`. Mark its preview `mocks`.
2. While a page loads, show `Cell showSkeleton` rows, and keep the row count at the page size, so the table doesn't jump. A stale response must not overwrite a newer one.
3. Update the table page's "Pagination" section: say pagination is server-side here, show the new example, and link to the `pagination` page for the other compositions.
4. Delete the hand-built controls from the example.

## Acceptance criteria

- [ ] The example imports `Pagination` parts from `@ui-kit.ai/components` and builds no pagination buttons by hand: `grep -n "LucideChevron" apps/docs/components/examples/table/pagination.tsx` finds nothing.
- [ ] The example fetches from `/stocks`, and the table page marks its preview `mocks`.
- [ ] The table page links to the `pagination` page.
- [ ] The example's source appears in the built docs HTML (`apps/docs/out/docs/components/table.html`).
- [ ] `pnpm check` and `pnpm build` pass.

## Out of scope

- Combining paging with sorting in one example.
- Changes to the `Pagination` components or the mock API.
