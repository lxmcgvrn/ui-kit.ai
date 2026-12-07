import { tv } from 'tailwind-variants'

/** Row styling shared by the collection components that render selectable rows. */
export const collectionRowStyles = tv({
  base: [
    'group/row',
    'flex items-center gap-2',
    'text-accent-12 text-sm',
    'cursor-default select-none',
    'rounded-sm px-2 py-1',
    '-outline-offset-2',
    'transition-colors',
    'forced-color-adjust-none',
    // disabled
    'disabled:text-neutral-10',
    // hover
    'hover:bg-tint-1',
    // focus
    'focus-visible:bg-tint-1',
    // pressed
    'pressed:bg-tint-2',
    // selected
    'selected:bg-tint-2',
    // current page, for rows that navigate
    'data-current:bg-tint-2',
    // drag and drop
    'dragging:opacity-50',
    'drop-target:bg-tint-1',
  ],
})

/** Styling for the small icon buttons that sit inside a collection row. */
export const collectionRowButtonStyles = tv({
  base: [
    'flex shrink-0 items-center justify-center',
    'size-4 rounded-sm',
    'text-accent-11',
    'cursor-pointer',
    '[&_svg]:shrink-0 [:where(&)_svg]:size-4',
    // hover
    'hover:text-accent-12',
  ],
})
