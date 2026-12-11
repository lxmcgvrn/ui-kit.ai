import { tv } from 'tailwind-variants'

/** Row styling shared by the collection components that render selectable rows. */
export const collectionRowStyles = tv({
  base: [
    'group/row flex items-center gap-2 rounded-sm px-2 py-1',
    'text-hi-contrast cursor-default text-sm -outline-offset-2 forced-color-adjust-none select-none',
    'disabled:text-placeholder',
    'hover:bg-tint focus-visible:bg-tint pressed:bg-tint-hover selected:bg-tint-hover transition-colors',
    // The current page, for rows that navigate.
    'data-current:bg-tint-hover',
    'dragging:opacity-50 drop-target:bg-tint',
  ],
})

/** Styling for the small icon buttons that sit inside a collection row. */
export const collectionRowButtonStyles = tv({
  base: [
    'flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm',
    'text-lo-contrast hover:text-hi-contrast',
    '[&_svg]:shrink-0 [:where(&)_svg]:size-4',
  ],
})
