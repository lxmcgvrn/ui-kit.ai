---
title: Restore column resizing on the table
status: done
priority: p2
type: feat
size: s
depends_on: [monorepo-docs-and-guides]
---

## Context

`Column` in `packages/components/src/table.tsx` has its resizer commented out (`{/* {props.width != null && <RACColumnResizer className={resizerStyles()} />} */}`), and `resizerStyles` no longer exists. `ResizableTableContainer` is exported, but nothing uses it, and no example or test covers resizing. React Aria needs the table inside a `ResizableTableContainer`, columns with width props (`width`, `defaultWidth`, `minWidth`, `maxWidth`), and a `ColumnResizer` in each resizable column.

Read `backlog/table/README.md`, then `Column` and `ResizableTableContainer` in `table.tsx`, and React Aria's Table resizing docs. A `ColumnResizer` has to sit beside the column's label group, outside its truncation, so `Column` should place it. Check whether React Aria's `allowsResizing` render prop is the right signal for when to render it, in place of the commented-out `props.width != null`.

## Work required

1. Add a styled resizer for `Column` to render: a drag handle on the column's trailing edge with hover, focus-visible and resizing states. Use the library's scale values, and no borders thinner than 1px.
2. Decide how a column opts in, and document the choice in the commit message. The default should need no extra markup in the common case.
3. Add `table/resizing` in `apps/docs/components/examples/`: a table in `ResizableTableContainer` with some columns resizable and one fixed. It uses static data, since resizing involves no server.
4. Add tests to `table.test.tsx`.
5. Add a "Resizing columns" section to the table docs page, covering the container requirement.

## Acceptance criteria

- [x] A test focuses a column's resizer and resizes it with the keyboard, and `onResize` and `onResizeEnd` fire with a changed width.
- [x] A test shows that a column that doesn't opt in has no resizer.
- [x] The commented-out resizer line is gone from `table.tsx`.
- [x] The resizing example's source appears in the built docs HTML.
- [x] `pnpm check` and `pnpm build` pass.

## Out of scope

- Saving widths between visits, double-click to fit content, and sticky columns.
- Sorting and drag-and-drop.
