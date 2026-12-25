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
  base: "text-lo-contrast col-span-full px-3 py-1 text-xs font-medium tracking-wide uppercase",
});

/**
 * A row in a list. Its icons, and anything else without a color of its own, are quieter than its text.
 */
export const collectionItemStyles = tv({
  base: [
    "text-lo-contrast svg-lh mb-px items-center rounded-sm px-1.5 text-sm outline-0",
    "cursor-default forced-color-adjust-none select-none",
    // hover, unless a keyboard is moving focus through the list
    "group-not-has-data-focus-visible/collection:hover:bg-tint-lo-contrast",
    // the current page. A selected row keeps its weight, because medium text is wider.
    "selected:bg-tint-lo-contrast current:bg-tint-lo-contrast current:font-medium",
    // keyboard focus: the primary color, in place of a ring
    "focus-visible:bg-primary focus-visible:on-primary",
    // dragging a row, and holding it over another that can take it
    "dragging:opacity-50 drop-target:bg-tint-hi-contrast",
    "disabled:cursor-not-allowed disabled:opacity-50",
  ],
});

/**
 * A row of a tree, which indents each level by an icon and its gap.
 */
export const collectionTreeItemStyles = tv({
  base: [
    "group/tree-item flex",
    "pl-[calc((var(--tree-item-level)-1)*(--spacing(5))+(--spacing(1.5)))]",
  ],
  extend: collectionItemStyles,
});

/**
 * A small button that belongs to a row itself, such as the chevron that folds it.
 */
export const collectionItemButtonStyles = tv({
  base: "svg-lh text-placeholder focus-ring rounded-sm align-middle",
});

/**
 * A row's text, in an element of its own beside any icons.
 */
export const collectionItemTextStyles = tv({
  base: "text-hi-contrast truncate px-1.5 py-1",
});

/**
 * The row at the end of a list that shows more rows are loading.
 */
export const collectionLoadMoreStyles = tv({
  base: "text-lo-contrast svg-lh text-sm",
});

/**
 * What the row that loads more shows, such as a `Loader` and some text, in its middle.
 */
export const collectionLoadMoreContentStyles = tv({
  base: "flex items-center justify-center gap-1.5 py-1.5",
});
