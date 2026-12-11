import { tv } from 'tailwind-variants'

/** The groove a `ProgressBar` or `Meter` fill runs in. */
export const trackVariants = tv({
  base: 'border-neutral-a4 bg-neutral-4 h-2 w-full overflow-hidden rounded-full border',
  variants: {
    intent: {
      error: 'border-red-a4 bg-red-4',
      success: 'border-green-a4 bg-green-4',
      warning: 'border-yellow-a4 bg-yellow-4',
    },
  },
})

/** The filled part of a track. The caller sizes it, in percent. */
export const fillVariants = tv({
  base: 'bg-neutral-12 h-full rounded-full',
  defaultVariants: {
    isIndeterminate: false,
  },
  variants: {
    intent: {
      error: 'bg-red-12',
      success: 'bg-green-12',
      warning: 'bg-yellow-12',
    },
    isIndeterminate: {
      // eslint-disable-next-line no-restricted-syntax -- The bar grows, and scaling it would stretch its round ends.
      false: 'ease-out-expo transition-[width] duration-500',
      // Progress is unknown, so a band sweeps the whole track instead.
      true: 'shimmer w-full bg-transparent [--shimmer-color:var(--neutral-12)]',
    },
  },
})
