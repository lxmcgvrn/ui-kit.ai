import { tv } from 'tailwind-variants'

/**
 * A row in a list that the arrow keys move through, such as a `Menu`, `ListBox` or `NavigationTree`.
 */
export const collectionItemStyles = tv({
    base: [
        'group/collection-item',
        'text-hi-contrast text-sm',
        'mb-px rounded-sm outline-0',
        'cursor-default select-none',
        'forced-color-adjust-none',
        // disabled, with everything in the row that is quieter than its text
        'disabled:text-placeholder',
        'disabled:[--theme-default-text-lo-contrast:var(--theme-default-text-placeholder)]',
        // hover, unless a keyboard is moving focus through the list
        'not-in-[:is([role=listbox],[role=menu],[role=treegrid]):has([data-focus-visible])]:hover:bg-tint',
        // selected, or the current page
        'selected:font-medium current:font-medium',
        'not-focus-visible:selected:bg-tint not-focus-visible:current:bg-tint',
        // keyboard focus: the primary color, in place of a ring
        'focus-visible:bg-primary focus-visible:on-primary',
    ],
})

/**
 * What a row shows: text, with less space beside an icon at either end. It goes on the row, or on the link that fills it.
 */
export const collectionItemContentStyles = tv({
    base: [
        'flex items-center gap-1.5',
        'px-3 py-1',
        'svg-lh',
        'has-[>svg:first-child]:pl-2',
        // CSS can't see plain text, so an only child counts as first: wrap the text to put an icon after it
        'has-[>svg:last-child:not(:only-child)]:pr-2',
        // icons are quieter than the text, unless they have a color of their own
        '[:where(&)>svg]:text-lo-contrast',
    ],
})

/**
 * A row's text, when it has a description under it or components in it.
 */
export const collectionItemLabelStyles = tv({
    base: 'flex items-center gap-1 truncate',
})

/**
 * The quieter line under a row's label.
 */
export const collectionItemDescriptionStyles = tv({
    base: [
        'truncate text-sm font-normal',
        'text-lo-contrast group-focus/collection-item:text-hi-contrast',
    ],
})

/**
 * A list of rows that fills a popover, and scrolls inside it.
 */
export const collectionPopoverStyles = tv({
    base: [
        'max-h-[inherit] scrollbar-thin overflow-auto',
        'p-1 outline-0',
        // keeps the rows and scrollbar inside the popover's corners
        '[clip-path:inset(0_0_0_0_round_.25rem)]',
    ],
})

/**
 * The heading of a section of rows.
 */
export const collectionHeaderStyles = tv({
    base: 'text-lo-contrast px-3 py-1 text-xs font-medium tracking-wide uppercase',
})
