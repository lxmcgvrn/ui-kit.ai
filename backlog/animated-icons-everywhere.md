---
title: Use AnimatedIconContainer wherever an icon can change
status: done
priority: p2
type: feat
size: m
---

## Context

`AnimatedIconContainer` (`packages/components/src/animated-icon-container.tsx`) animates a swap between two icons, and `Input`, `FieldButtonCopy`, `ButtonCopy` and `FieldButtonVisibility` already use it. Other components still render an icon that can change, so the change snaps. Read `field-button-copy.tsx` and `input.tsx` first as the examples to copy, then the `# Transitions` section of `packages/components/src/AGENTS.md`.

Starting points from a quick search of `packages/components/src` (the search is not exhaustive, so look further):

- `select.tsx`: `SelectButton` renders its `slotRight` icon (default `LucideChevronsUpDown`) bare. This is the case that prompted the ticket.
- `combo-box.tsx`: the trigger renders a bare `LucideChevronsUpDown`.

The select and the combo box also change their right-hand icon: `LucideChevronDown` while closed, `LucideChevronUp` while open, swapped through `AnimatedIconContainer`. Read the open state from React Aria's `SelectStateContext` and `ComboBoxStateContext`.

The rest:

- `code-block.tsx`: the copy button swaps `LucideCheck` and `LucideCopy` on `hasCopied` without the container.
- `table.tsx`: `ColumnSortControl` swaps `LucideArrowUp` and `LucideArrowUpDown` on `sortDirection`.
- `options.tsx`: the selected-option checkmark appears and disappears.
- `button.tsx`: `ButtonLoadingState` swaps the content for a `Loader` while `isPending`. Decide whether this counts as an icon swap.

## Work required

Search `packages/components/src` for icons that are conditional or can be replaced by the consumer, and for each one decide whether it can change over time. Where it can, render it through `AnimatedIconContainer`, passing a single icon element as the child. Where it cannot (a fixed icon nobody can swap), leave it alone.

In `select.tsx` and `combo-box.tsx`, replace the `LucideChevronsUpDown` with `LucideChevronDown` when closed and `LucideChevronUp` when open, as the single child of `AnimatedIconContainer`. A `slotRight` the consumer passes to `SelectButton` goes through the container too, so a change to it animates.

## Acceptance criteria

- [x] `SelectButton` and the combo box trigger show `LucideChevronDown` when closed and `LucideChevronUp` when open, and swap them through `AnimatedIconContainer`.
- [x] A test opens each one and checks the trigger's icon changes. It does not assert how the swap looks.
- [x] No component in `packages/components/src` swaps between two icons with a ternary outside `AnimatedIconContainer`, other than the container's own file. A search for `? <Lucide` finds none.
- [x] Every candidate listed in Context is either converted or has a one-line reason for being left alone in the commit message.
- [x] Existing behaviour tests still pass. Any test added checks behaviour, not appearance (see `# Testing` in `packages/components/src/AGENTS.md`).
- [x] `pnpm check` passes.

## Out of scope

- Icons that animate by rotating, such as the chevrons in `disclosure.tsx` and `tree.tsx`.
- Tuning `AnimatedIconContainer`'s own timing or styles.
- Content that is not an icon, such as text labels or the `Loader` spinner's own animation.
