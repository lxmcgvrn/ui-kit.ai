import { tv } from 'tailwind-variants'

/** The groove a `ProgressBar` or `Meter` fill runs in. */
export const trackVariants = tv({
  base: 'border-accent-a4 bg-tint-1 h-2 w-full overflow-hidden rounded-full border',
})

/** The filled part of a track. The caller sizes it, in percent. */
export const fillVariants = tv({
  base: 'bg-accent-12 h-full rounded-full',
  defaultVariants: {
    isIndeterminate: false,
  },
  variants: {
    isIndeterminate: {
      // eslint-disable-next-line no-restricted-syntax -- The bar grows, and scaling it would stretch its round ends.
      false: 'ease-out-expo transition-[width] duration-500',
      // Progress is unknown, so a band sweeps the whole track instead.
      true: [
        'animate-shimmer',
        'w-full bg-transparent bg-linear-to-r bg-size-[200%_100%]',
        'via-accent-12 from-transparent to-transparent',
      ],
    },
  },
})
