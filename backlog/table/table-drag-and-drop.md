---
title: Finish drag-and-drop row reordering on the table
status: todo
priority: p2
type: feat
size: s
depends_on: [monorepo-docs-and-guides]
---

## Context

`TableHeader` already adds a `drag` column and `Row` renders `<RACButton slot='drag'>≡</RACButton>` when the table `allowsDragging`, but the handle is a placeholder glyph, there is no drop indicator, and no example or test exercises it. No other component has drag-and-drop yet, so this sets the pattern for the rest. React Aria drives it with `useDragAndDrop` and passes the hooks to `Table` as `dragAndDropHooks`.

Read `backlog/table/README.md`, then `Row` and `TableHeader` in `packages/components/src/table.tsx`, and React Aria's Table drag-and-drop docs.

## Work required

1. Replace the `≡` glyph with a styled drag handle button (a grip icon) with hover, focus-visible and pressed states that follow `Button`. It keeps `slot='drag'` and a clear accessible label.
2. Style the row drop indicator through the table body's `renderDropIndicator`, so it shows where a dragged row will land.
3. Add `table/reorder` in `apps/docs/components/examples/`: rows in `useListData`, reordered by `useDragAndDrop` with `onReorder`. It uses local state, since reordering is a client interaction.
4. Add tests to `table.test.tsx`. Use the keyboard: mouse dragging is flaky in a browser test.
5. Add a "Reordering rows" section to the table docs page.

## Acceptance criteria

- [ ] A test focuses a row's drag handle and moves the row with the keyboard (Enter, arrow key, Enter), and `onReorder` is called with the moved row's key and the target.
- [ ] A test shows that a table without `allowsDragging` renders no drag handles.
- [ ] `table.tsx` no longer contains the `≡` glyph.
- [ ] The reordering example's source appears in the built docs HTML.
- [ ] `pnpm check` and `pnpm build` pass.

## Out of scope

- Dragging between tables, dragging several rows, and saving the new order to the mock API.
- Sorting and column resizing.
