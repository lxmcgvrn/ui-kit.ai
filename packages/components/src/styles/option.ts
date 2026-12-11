import { tv } from 'tailwind-variants'

/** A `Menu` or `ListBox`. An item's icon or end control opens a column for all. */
export const optionListStyles = tv({
  base: [
    'p-1',
    // `--spacing(6)` is the size-4 icon or checkbox, plus the gap-2 to the text.
    '[--option-icon-column:0px] has-[[data-option-icon]]:[--option-icon-column:--spacing(6)]',
    '[--option-end-column:0px] has-[[data-option-end]]:[--option-end-column:--spacing(6)]',
  ],
})

/** Fits the list to a popover's height, and scrolls past it. */
export const optionsScrollAreaStyles = tv({ base: 'max-h-[inherit] [clip-path:inset(0_0_0_0_round_.25rem)]' })

/** A group of options under a header. */
export const optionSectionStyles = tv({ base: 'mb-2 last:mb-0' })

/** The heading above a group of options. */
export const optionSectionHeaderStyles = tv({
  base: 'text-neutral-11 mt-3 mb-1.5 px-1.5 text-xs font-medium tracking-wide uppercase',
})

/** An item in a `ListBox` or `Menu`. */
export const optionStyles = tv({
  base: [
    // Columns come from the list, so every item lines up.
    'group/option grid grid-cols-[var(--option-icon-column)_minmax(0,1fr)_var(--option-end-column)] items-center',
    'text-neutral-12 mb-px cursor-default rounded-md px-2 py-1 text-sm select-none',
    '-outline-offset-2 forced-color-adjust-none',
    'disabled:text-neutral-10 hover:bg-neutral-4 focus:bg-neutral-4 pressed:bg-neutral-5',
  ],
  compoundVariants: [
    {
      class: 'selected:bg-red-5',
      isDestructive: true,
      selectionMode: 'single',
    },
  ],
  variants: {
    isDestructive: {
      true: 'text-red-12 hover:bg-red-4 focus:bg-red-4 pressed:bg-red-5',
    },
    selectionMode: {
      multiple: '',
      none: '',
      // With `multiple`, a checkbox shows selection instead.
      single: 'selected:bg-neutral-5',
    },
  },
})

/** The decorative icon before an option's label. */
export const optionIconStyles = tv({
  base: [
    'text-neutral-11 pointer-events-none col-start-1 flex size-4 items-center justify-center',
    '[&_svg]:shrink-0 [:where(&)_svg]:size-4',
  ],
  variants: {
    isDestructive: {
      true: 'text-red-11',
    },
  },
})

/** Holds an option's label and description, one above the other. */
export const optionTextStyles = tv({ base: 'col-start-2 truncate' })

/** An option's name. */
export const optionLabelStyles = tv({ base: 'flex items-center gap-1 truncate font-normal' })

/** The quieter line under an option's label. */
export const optionDescriptionStyles = tv({
  base: 'text-neutral-11 group-focus/option:text-neutral-12 block truncate text-sm font-normal',
  variants: {
    isDestructive: {
      true: 'text-red-11 group-focus/option:text-red-12',
    },
  },
})

/** The checkbox or submenu chevron at the end of an item. */
export const optionEndStyles = tv({ base: 'text-neutral-11 col-start-3 flex justify-self-end [:where(&)_svg]:size-4' })
