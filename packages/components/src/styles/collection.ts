import { tv } from "tailwind-variants";

/**
 * A list that the arrow keys move through, such as a `ListBox` or `NavigationTree`.
 */
export const collectionStyles = tv({
  base: "group/collection outline-0",
});

/**
 * A list whose rows share three columns, for an icon, text and a checkmark, so that the text lines up. A column that no row uses takes no space.
 */
export const collectionGridStyles = tv({
  base: [
    // layout
    "grid grid-cols-[auto_1fr_auto]",
    // rows keep their height in a taller list
    "content-start",
    // context
    // an empty list's message isn't a row, so it needs no columns
    "empty:block",
  ],
  extend: collectionStyles,
});

/**
 * A row, or a section of rows, that lines up with the columns of the list it's in.
 */
export const collectionSubgridStyles = tv({
  base: "col-span-full grid grid-cols-subgrid",
});

/**
 * A list that fills a popover, and scrolls inside it, such as a `Menu`.
 */
export const collectionPopoverStyles = tv({
  base: "max-h-[inherit] scrollbar-thin overflow-auto rounded-sm p-1",
  extend: collectionGridStyles,
});

/**
 * A section of rows, apart from the one above it.
 */
export const collectionSectionStyles = tv({
  base: "not-first:mt-4",
});

/**
 * The heading of a section of rows.
 */
export const collectionHeaderStyles = tv({
  base: "text-lo-contrast col-span-full mb-1.25 px-2 py-1.25 text-sm font-medium",
});

/**
 * A row in a list, as tall as a week in a calendar, so that they line up side by side. Its icons, and anything else without a color of its own, are quieter than its text.
 */
const collectionItemStyles = tv({
  base: [
    // layout
    "svg-lh items-center",
    // spacing
    "mb-px px-2",
    // shape
    "rounded-sm",
    // color
    "text-lo-contrast forced-color-adjust-none",
    // text
    "text-sm",
    // behavior
    "cursor-default select-none",
    // hover
    // unless a keyboard is moving focus through the list
    "group-not-has-data-focus-visible/collection:hover:bg-tint-lo-contrast",
    // focus
    "outline-0",
    // the accent color, in place of a ring
    "focus-visible:bg-accent-lo-contrast focus-visible:on-accent",
    // pressed
    // important, because the hover above is stronger than a plain `pressed:`
    "pressed:bg-tint-md-contrast!",
    // disabled
    "disabled:cursor-not-allowed disabled:opacity-50",
    // selected
    // a selected row keeps its weight, unlike the current page, because medium text is wider
    "selected:bg-tint-lo-contrast",
    // current
    "current:bg-tint-lo-contrast current:font-medium",
  ],
});

/**
 * A row of a grid. The space between its parts is their margin, because a gap would also indent rows without an icon.
 */
export const collectionGridItemStyles = tv({
  base: [collectionSubgridStyles(), "space-x-2"],
  extend: collectionItemStyles,
});

/**
 * A row whose text fills the space beside its icons and controls.
 */
export const collectionFlexItemStyles = tv({
  base: "flex gap-2",
  extend: collectionItemStyles,
});

/**
 * A row of a tree, which indents each level by an icon and its gap.
 */
export const collectionTreeItemStyles = tv({
  base: "pl-[calc((var(--tree-item-level)-1)*(--spacing(5.5))+(--spacing(2)))]",
  extend: collectionFlexItemStyles,
});

/**
 * A row's text, in an element of its own beside any icons.
 */
export const collectionItemTextStyles = tv({
  base: "text-hi-contrast flex-1 truncate py-1.25",
});
