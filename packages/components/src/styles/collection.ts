import { tv } from "tailwind-variants";

import { intentStyles } from "./intent";

/**
 * A list that the arrow keys move through, such as a `ListBox` or `NavigationTree`.
 */
export const collectionStyles = tv({
  base: "group/collection outline-0",
});

/**
 * A list whose rows each lay out their own content, such as a `GridList`.
 */
export const collectionListStyles = tv({
  base: "w-full",
  extend: collectionStyles,
});

/**
 * A list whose rows share three columns, for an icon, text and a checkmark, so that the text lines up. A column that no row uses takes no space.
 */
export const collectionGridStyles = tv({
  base: [
    "grid grid-cols-[auto_1fr_auto]",
    // rows keep their height in a taller list
    "content-start",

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
  base: [
    "col-span-full",
    "mb-1.25 px-2 py-1.25",
    "text-sm font-medium",

    "text-lo-contrast",
  ],
});

/**
 * A row in a list, as tall as a week in a calendar, so that they line up side by side. Its icons, and anything else without a color of its own, are quieter than its text.
 */
export const collectionItemStyles = tv({
  base: [
    "svg-lh",
    "items-center",
    "mb-px px-2",
    "rounded-sm",
    "text-sm",
    "cursor-default outline-0 select-none",

    "text-lo-contrast",

    // unless a keyboard is moving focus through the list
    "group-not-has-data-focus-visible/collection:hover:bg-tint-lo-contrast",
    // the accent color, in place of a ring
    "focus-visible:bg-accent-lo-contrast focus-visible:on-accent",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "current:bg-tint-lo-contrast current:font-medium",
    // important, because the hover above is stronger than a plain `pressed:`
    "pressed:bg-tint-md-contrast!",
    // a selected row keeps its weight, unlike the current page, because medium text is wider
    "selected:bg-tint-lo-contrast",

    "forced-color-adjust-none",
  ],
  extend: intentStyles,
});

/**
 * A row in a list whose rows each lay out their own content.
 */
export const collectionListItemStyles = tv({
  base: "flex gap-2",
  extend: collectionItemStyles,
});

/**
 * A row of a grid. The space between its parts is their margin, because a gap would also indent rows without an icon.
 */
export const collectionGridItemStyles = tv({
  base: [collectionSubgridStyles(), "space-x-2"],
  extend: collectionItemStyles,
});

/**
 * A row's text, in an element of its own beside any icons.
 */
export const collectionItemTextStyles = tv({
  base: "text-hi-contrast truncate py-1.25",
});

/**
 * The text of a row in a list whose rows share columns, after its icon.
 */
export const collectionGridItemTextStyles = tv({
  base: "col-start-2",
  extend: collectionItemTextStyles,
});

/**
 * The text of a row in a list whose rows each lay out their own content, which fills the space that's left.
 */
export const collectionListItemTextStyles = tv({
  base: "flex-1",
  extend: collectionItemTextStyles,
});
