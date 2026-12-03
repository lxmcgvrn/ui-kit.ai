---
title: Wire up and document table sorting
status: done
priority: p2
type: feat
size: s
depends_on: [table-mock-api]
---

## Context

`Column` in `packages/components/src/table.tsx` shows a sort control when the column `allowsSorting`, but no example or test exercises sorting, so nobody knows it works. React Aria sorts by a controlled `sortDescriptor` and `onSortChange` on `Table`. In a real app the sort happens on the server, so the example fetches from the mock `/stocks` endpoint.

Read `backlog/table/README.md`, then `Column` and `ColumnSortControl` in `table.tsx`, and React Aria's Table sorting docs. `Column` wraps its label in a `RACGroup` with `role='presentation'` and `tabIndex={-1}`: check that this doesn't swallow presses or focus on a sortable header.

## Work required

1. Check that a sortable header sorts by mouse and by keyboard, and that `aria-sort` follows the sort direction. Fix whatever is broken.
2. Add `table/sorting` in `apps/docs/components/examples/`. It keeps a `sortDescriptor` in state, fetches `/stocks` with `sort` and `direction`, and shows rows of `Cell showSkeleton` while loading. A stale response must not overwrite a newer one. Mark its preview `mocks`.
3. Add `table.test.tsx` next to the component. It uses local rows and a handler, not the mock.
4. Add a "Sorting" section to the table docs page.

## Acceptance criteria

- [x] A test presses a sortable header and sees `onSortChange` called with ascending, then descending on a second press.
- [x] A test does the same with the Enter key on a focused header.
- [x] A test shows that a column without `allowsSorting` does not call `onSortChange`.
- [x] The sorting example's source appears in the built docs HTML (`apps/docs/out/docs/components/table.html`).
- [x] `pnpm check` and `pnpm build` pass.

## Out of scope

- How `ColumnSortControl` renders its icons. `animated-icons-everywhere` owns that.
- Sorting by more than one column, or client-side sort helpers.
