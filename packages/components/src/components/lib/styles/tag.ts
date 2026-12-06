import { tv } from 'tailwind-variants'

/** One look for every tag, from a plain `Tag` to a filter in a `FilterMenu`. */
export const tagStyles = tv({
  base: [
    'inline-flex h-6 shrink-0 items-center',
    'rounded-full border',
    'text-sm font-medium',
    // Clips content as the width animates. Unlike `hidden`, it never scrolls.
    'overflow-clip',
    // selected
    'selected:surface-primary',
    // disabled, unless the tag is leaving
    'data-disabled:not-data-exiting:cursor-not-allowed data-disabled:not-data-exiting:opacity-50',
    // transition, where hover colours snap
    'ease-out-expo transition-[width,margin-inline-end,opacity,filter] duration-500',
    'entering:starting:opacity-0 entering:starting:blur-[1px]',
    'exiting:opacity-0 exiting:blur-[1px]',
    'motion-reduce:transition-none',
  ],
  defaultVariants: {
    isDashed: false,
    variant: 'default',
  },
  variants: {
    isDashed: {
      false: 'border-solid',
      true: 'border-dashed',
    },
    variant: {
      // Hover and press apply to tags that respond to them.
      default: [
        'bg-tint/80 border-field text-lo-contrast',
        'data-hovered:bg-tint data-hovered:border-field-hover data-hovered:cursor-pointer',
        'pressed:bg-tint',
      ],
      solid: 'surface-primary',
    },
  },
})

/** Sits inside a tag at its natural width, for `useFitWidth` to measure. */
export const tagContentStyles = tv({
  base: [
    'flex h-full w-max shrink-0 items-center gap-1.5',
    'px-3',
    '[&:has(>[data-slot=slot-left])]:ps-1.5',
    '[&:has(>[data-slot=slot-right])]:pe-1.5',
    '[&_svg]:shrink-0 [:where(&)_svg]:size-4',
  ],
  variants: {
    // Squares the tag off at its height, as `Button`'s `isIcon` does.
    isIcon: {
      true: 'gap-0 px-0.75 [&:has(>[data-slot=slot-left])]:ps-0.75',
    },
  },
})

export const tagRemoveStyles = tv({
  base: [
    'flex size-4 shrink-0 items-center justify-center',
    'rounded-full',
    'cursor-pointer opacity-60',
    'transition-opacity hover:opacity-100',
  ],
})
