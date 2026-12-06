import { tv } from 'tailwind-variants'

/** An item in a `ListBox` or `Menu`. */
export const optionStyles = tv({
  base: [
    'group/option',
    'flex items-center gap-1.5',
    'cursor-default',
    'text-hi-contrast text-sm',
    'rounded-md select-none',
    'px-2 py-1',
    'mb-0.25',
    'forced-color-adjust-none',
    // disabled
    'disabled:text-placeholder',
    // hover
    'hover:bg-tint',
    // focus
    'focus:bg-tint',
    // pressed
    'pressed:bg-tint',
    // selected
    'selected:bg-tint',
  ],
  variants: {
    intent: {
      error: 'error',
    },
  },
})

/** The decorative icon before an option's label. */
export const optionIconStyles = tv({
  base: [
    'flex size-4 shrink-0 items-center justify-center',
    'text-lo-contrast',
    'pointer-events-none',
    '[&_svg]:shrink-0 [:where(&)_svg]:size-4',
  ],
})

/** Holds an option's label and description, one above the other. */
export const optionTextStyles = tv({ base: 'flex-1 truncate' })

export const optionLabelStyles = tv({ base: 'flex items-center gap-1 truncate font-normal' })

export const optionDescriptionStyles = tv({
  base: 'text-lo-contrast group-focus/option:text-hi-contrast block truncate text-sm font-normal',
})

/** The checkmark or chevron at the end of an option. */
export const optionIndicatorStyles = tv({ base: 'text-lo-contrast size-4 shrink-0' })

export const optionSectionStyles = tv({ base: 'mb-2 last:mb-0' })

export const optionSectionHeaderStyles = tv({
  base: 'text-lo-contrast mt-3 mb-1.5 px-1.5 text-xs font-medium tracking-wide uppercase',
})

/** Fits the list to a popover's height, and scrolls past it. */
export const optionsScrollAreaStyles = tv({ base: 'max-h-[inherit] [clip-path:inset(0_0_0_0_round_.25rem)]' })
