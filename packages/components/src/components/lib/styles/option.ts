import { tv } from 'tailwind-variants'

/** An item in a `ListBox` or `Menu`. */
export const optionStyles = tv({
  base: [
    'group/option',
    // Columns come from the list, so every item lines up.
    'grid grid-cols-[var(--option-icon-column)_minmax(0,1fr)_var(--option-end-column)] items-center',
    'cursor-default',
    'text-accent-12 text-sm',
    'rounded-md select-none',
    'px-2 py-1',
    'mb-px',
    '-outline-offset-2',
    'forced-color-adjust-none',
    // disabled
    'disabled:text-neutral-10',
    // hover
    'hover:bg-tint-1',
    // focus
    'focus:bg-tint-1',
    // pressed
    'pressed:bg-tint-2',
  ],
  variants: {
    intent: {
      error: 'error',
    },
    selectionMode: {
      multiple: '',
      none: '',
      // With `multiple`, a checkbox shows selection instead.
      single: 'selected:bg-tint-2',
    },
  },
})

/** The decorative icon before an option's label. */
export const optionIconStyles = tv({
  base: [
    'col-start-1 flex size-4 items-center justify-center',
    'text-accent-11',
    'pointer-events-none',
    '[&_svg]:shrink-0 [:where(&)_svg]:size-4',
  ],
})

/** Holds an option's label and description, one above the other. */
export const optionTextStyles = tv({ base: 'col-start-2 truncate' })

export const optionLabelStyles = tv({ base: 'flex items-center gap-1 truncate font-normal' })

export const optionDescriptionStyles = tv({
  base: 'text-accent-11 group-focus/option:text-accent-12 block truncate text-sm font-normal',
})

/** The checkbox or submenu chevron at the end of an item. */
export const optionEndStyles = tv({ base: 'text-accent-11 col-start-3 flex justify-self-end [:where(&)_svg]:size-4' })

/** A `Menu` or `ListBox`. An item's icon or end control opens a column for all. */
export const optionListStyles = tv({
  base: [
    'p-1',
    // `--spacing(6)` is the size-4 icon or checkbox, plus the gap-2 to the text.
    '[--option-icon-column:0px] has-[[data-option-icon]]:[--option-icon-column:--spacing(6)]',
    '[--option-end-column:0px] has-[[data-option-end]]:[--option-end-column:--spacing(6)]',
  ],
})

export const optionSectionStyles = tv({ base: 'mb-2 last:mb-0' })

export const optionSectionHeaderStyles = tv({
  base: 'text-accent-11 mt-3 mb-1.5 px-1.5 text-xs font-medium tracking-wide uppercase',
})

/** Fits the list to a popover's height, and scrolls past it. */
export const optionsScrollAreaStyles = tv({ base: 'max-h-[inherit] [clip-path:inset(0_0_0_0_round_.25rem)]' })
