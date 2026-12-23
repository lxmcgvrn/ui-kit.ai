import { tv } from 'tailwind-variants'

/**
 * A row in a list that the arrow keys move through, such as a `Menu`, `ListBox` or `NavigationTree`.
 */
export const collectionItemStyles = tv({
    base: [
        'flex items-center gap-1.5',
        'cursor-default',
        'text-hi-contrast text-sm',
        'rounded-sm outline-0 select-none',
        'mb-px',
        'forced-color-adjust-none',
        // disabled
        'disabled:text-placeholder',
        // hover, unless a keyboard is moving focus through the list
        'not-in-[:is([role=listbox],[role=menu],[role=treegrid]):has([data-focus-visible])]:hover:bg-tint',
        // keyboard focus: the primary color, in place of a ring
        'focus-visible:bg-primary focus-visible:text-accent',
    ],
})

/**
 * The space around what a row shows. An icon at either end is as far from the edge as from the top and bottom.
 */
export const collectionItemPaddingStyles = tv({
    base: [
        'px-3 py-1',
        'has-[>svg:first-child]:pl-2',
        // CSS ignores text, so an icon before plain text is also the last child
        'has-[>svg:last-child:not(:only-child)]:pr-2',
    ],
})

/**
 * The heading of a section of rows.
 */
export const collectionHeaderStyles = tv({
    base: 'text-lo-contrast px-3 py-1 text-xs font-medium tracking-wide uppercase',
})
