---
title: Add a ScrollArea component with scroll shims and a custom scrollbar
status: done
priority: p2
type: feat
size: m
---

## Context

React Aria has no scroll container, and the library scrolls in several places with the browser's own scrollbar, styled only by the `.scrollbar-thin` class in `src/components/index.css` (dialog, drawer, menu, table). This ticket adds `ScrollArea`: one component that scrolls on either axis or both, with two features.

1. **Scroll shims** (optional). Where there is more content beyond an edge, a fade from transparent to the base background colour shows at that edge, stuck to the edge of the scroll area, so it's clear the content continues. Prefer native CSS scroll-driven animations (`animation-timeline: scroll(...)`) over a scroll listener, because it's both cheaper and a nice touch: the fade grows as you scroll away from the start and shrinks as you approach the end.
2. **A custom scrollbar.** The browser's scrollbar is hidden and replaced by a thinner one that is hidden until needed, so mouse and trackpad users get the same experience, not a permanent bar on Windows and an overlay on macOS.

Native scrolling stays the mechanism. Only the bar is replaced, so wheel, touch momentum, keyboard scrolling, `scrollTo`, find in page, scroll snapping and sticky children all keep working.

Read `src/components/AGENTS.md` (transitions and testing), then `card.tsx` and `dialog.tsx` (`DialogContent`) for how small components are written: props extend the HTML element's props, `twMerge` merges the consumer's `className`, `displayName` is set, and children are the API. A paired example for the docs is `src/docs/app/docs/components/kbd/page.mdx` with its examples in `src/docs/components/examples/kbd`. The monorepo epic (`backlog/monorepo/`) moves these files to `packages/components/src` and `apps/docs`. If that has landed, use the new paths.

## Work required

**Component.** Add `src/components/scroll-area.tsx` exporting `ScrollArea` and `ScrollAreaProps`, and export both from `src/components/index.ts` in its alphabetical place.

- `orientation?: 'both' | 'horizontal' | 'vertical'`, default `'vertical'`. The first two use the React Aria names.
- `showShims?: boolean`, default `false`. The repo names display toggles `show*` (`showArrow`, `showSkeleton`) and state flags `is*`, so `hasShims` would be the odd one out.
- Children are the content. All other props go to the scroll container.

**Shims.** Sticky edge elements inside the scroll container, `pointer-events: none`, with a gradient from the shim colour to transparent, one pair per scrolling axis. Drive each one's opacity with a scroll-driven animation on the container's scroll timeline, with the animation range tied to the shim's own size, so the start shim is hidden at scroll position 0 and the end shim is hidden at the end. Use logical properties so the horizontal axis works for right-to-left text.

- The colour comes from a CSS variable that defaults to the `bg-base` token, so a consumer can set it when the area sits on a raised surface such as a card or popover. Document the variable.
- Check current browser support for `animation-timeline`. Where it's missing, the shims must simply not show, never show wrongly. Don't add a scroll-listener fallback.

**Scrollbar.** Hide the native bar with `scrollbar-width: none` and `::-webkit-scrollbar { display: none }`. Draw a thin overlay thumb for each scrolling axis that takes no layout space, so content never shifts when it appears.

- The thumb's size and position follow the scroll position. Update them without a React render per scroll event: write CSS variables from a scroll listener and a `ResizeObserver`, or position the thumb with the scroll timeline.
- The bar is hidden by default. It shows while scrolling, while the pointer is over the thumb or its track, and while the thumb is dragged, and fades out about a second after the last of those. The fade follows the `# Transitions` rules.
- The thumb is draggable with the mouse and pen (pointer events with pointer capture), and a click on the track scrolls toward that point. Touch scrolls natively, as it does without the bar. The thumb's hit area is bigger than the thin visual.
- Render no bar for an axis that has nothing to scroll. The bar is `aria-hidden`, since native scrolling already carries the semantics.

**Keyboard and focus.** A scroll container with no focusable content must itself be focusable so keyboard users can scroll it, with the library's usual focus ring. Check it against a scrollable region that contains buttons, where it must not add a redundant tab stop.

**Docs.** Add `src/docs/app/docs/components/scroll-area/page.mdx` with frontmatter, a props table, and examples under `src/docs/components/examples/scroll-area/`: default (vertical), horizontal, both axes, and with shims. Show the shim colour variable on a raised surface.

**Tests.** `src/components/scroll-area.test.tsx`, behaviour only (see `# Testing` in `src/components/AGENTS.md`): dragging the thumb scrolls the content; arrow keys scroll a focused area that has no focusable children; an area whose content fits renders no scrollbar thumb. Don't assert how the shims or the bar look.

## Acceptance criteria

- [x] `ScrollArea` scrolls vertically, horizontally and on both axes, set by `orientation`, and is exported from `src/components/index.ts`.
- [x] With `showShims`, a fade shows at an edge only while there is more content past it, and it follows the scroll position with no scroll listener. Verified by eye in the docs examples in vertical, horizontal and both-axes layouts.
- [x] The native scrollbar is hidden. The custom bar is thin, takes no layout space, is hidden at rest, appears while scrolling or hovering, and hides again after about a second.
- [x] The thumb can be dragged with the mouse, and a click on the track scrolls toward it.
- [x] Neither feature breaks wheel scrolling, keyboard scrolling, touch scrolling or `scrollTo`.
- [x] A scrollable region with no focusable content is keyboard focusable, and one with focusable content adds no extra tab stop.
- [x] A scroll event does not trigger a React render of `ScrollArea`.
- [x] The docs page has the four examples and a props table, and renders in `pnpm dev`.
- [x] The tests above exist and pass, and none asserts appearance.
- [x] `pnpm check` passes.

## Out of scope

- Replacing the `scrollbar-thin` and `no-scrollbar` uses in dialog, drawer, menu, table and tabs. That's a follow-up once this is proven.
- A JavaScript fallback for browsers without scroll-driven animations.
- Virtualisation, and scroll-linked effects other than the shims.
