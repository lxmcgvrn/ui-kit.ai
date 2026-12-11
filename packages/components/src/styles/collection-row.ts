import { tv } from 'tailwind-variants'

/** Row styling shared by the collection components that render selectable rows. */
export const collectionRowStyles = tv({
  base: [
    'group/row flex items-center gap-2 rounded-sm px-2 py-1',
    'text-neutral-12 cursor-default text-sm -outline-offset-2 forced-color-adjust-none select-none',
    'disabled:text-neutral-10',
    'hover:bg-neutral-4 focus-visible:bg-neutral-4 pressed:bg-neutral-5 selected:bg-neutral-5 transition-colors',
    // The current page, for rows that navigate.
    'data-current:bg-neutral-5',
    'dragging:opacity-50 drop-target:bg-neutral-4',
  ],
})

/** Styling for the small icon buttons that sit inside a collection row. */
export const collectionRowButtonStyles = tv({
  base: [
    'flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm',
    'text-neutral-11 hover:text-neutral-12',
    '[&_svg]:shrink-0 [:where(&)_svg]:size-4',
  ],
})
