---
title: Use Move icons for the top placements in the tooltip and popover examples
status: todo
priority: p3
type: docs
size: xs
---

## Context

The placement examples show one icon per direction. Five of the eight use the Lucide `Move*` icons, and the three top ones use `Arrow*` icons, so they look different from the rest. The two files are `src/docs/components/examples/tooltip/placement.tsx` and `src/docs/components/examples/popover/placement.tsx`. In each, the `top`, `top left` and `top right` entries of the icon map use `LucideArrowUp`, `LucideArrowUpLeft` and `LucideArrowUpRight`.

## Work required

In both files, swap those three for `LucideMoveUp`, `LucideMoveUpLeft` and `LucideMoveUpRight`, and fix the imports. Keep the import lists sorted the way ESLint wants them.

## Acceptance criteria

- [ ] Both files use `LucideMoveUp`, `LucideMoveUpLeft` and `LucideMoveUpRight` for the top placements.
- [ ] Neither file imports any `LucideArrow*` icon.
- [ ] `pnpm check` passes.

## Out of scope

- Other examples that use arrow icons.
- Changing the examples' layout or behaviour.
