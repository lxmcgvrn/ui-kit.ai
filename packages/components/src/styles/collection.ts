import { tv } from 'tailwind-variants'

/**
 * A list that the arrow keys move through, such as a `ListBox` or `NavigationTree`.
 */
export const collectionStyles = tv({
    base: 'group/collection outline-0',
})

/**
 * A list that fills a popover, and scrolls inside it, such as a `Menu`.
 */
export const collectionPopoverStyles = tv({
    base: 'max-h-[inherit] scrollbar-thin overflow-auto rounded-sm p-1',
    extend: collectionStyles,
})

/**
 * The heading of a section of rows.
 */
export const collectionHeaderStyles = tv({
    base: 'text-lo-contrast px-3 py-1 text-xs font-medium tracking-wide uppercase',
})

/**
 * A row in a list.
 */
export const collectionItemStyles = tv({
    base: [
        'text-hi-contrast mb-px rounded-sm text-sm outline-0',
        'cursor-default forced-color-adjust-none select-none',
        // hover, unless a keyboard is moving focus through the list
        'group-not-has-data-focus-visible/collection:hover:bg-tint',
        // the current page
        'current:bg-tint current:font-medium',
        'selected:bg-tint selected:font-medium',
        // keyboard focus: the primary color, in place of a ring
        'focus-visible:bg-primary focus-visible:on-primary',
        'disabled:opacity-50',
    ],
})

/**
 * What a row shows. It goes on the row, or on the link that fills it.
 */
export const collectionItemContentStyles = tv({
    base: [
        'svg-lh flex items-center gap-1.5 px-3 py-1',
        // an icon at either end has less space beside it
        'has-[>*+svg:last-child]:pr-2 has-[>svg:first-child]:pl-2',
        // and is quieter than the text, unless it has a color of its own
        '[:where(&)>svg]:text-lo-contrast',
    ],
})

/**
 * A row's text.
 */
export const collectionItemLabelStyles = tv({
    base: 'block truncate',
})

/**
 * The quieter line under a row's label.
 */
export const collectionItemDescriptionStyles = tv({
    base: 'text-lo-contrast font-normal',
})
