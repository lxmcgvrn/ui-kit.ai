import { tv } from 'tailwind-variants'

/** The box of a text field, date field or select: text, border and fill. */
export const fieldVariants = tv({
  base: ['text-neutral-12 h-8 rounded-lg text-base', 'disabled:text-neutral-10 readonly:text-neutral-10 placeholder:text-neutral-10'],
  compoundVariants: [
    {
      class: [
        'border-red-a5 bg-red-4',
        'hover:[&:not([data-disabled])]:border-red-a6 hover:[&:not([data-disabled])]:bg-red-5',
        'focus-visible:border-red-a6',
        'disabled:border-red-a4',
      ],
      isBorderless: false,
      isInvalid: true,
    },
  ],
  defaultVariants: {
    isBorderless: false,
  },
  variants: {
    isBorderless: {
      false: [
        'border-neutral-a5 bg-neutral-4 border transition-colors',
        'hover:[&:not([data-disabled])]:border-neutral-a6 hover:[&:not([data-disabled])]:bg-neutral-5',
        'focus-visible:border-neutral-a6 focus-visible:forced-colors:border-[ButtonBorder]',
        'disabled:border-neutral-a4 disabled:forced-colors:border-[GrayText]',
        'forced-colors:border-[Highlight]',
      ],
      true: 'bg-transparent',
    },
    isInvalid: {
      true: 'text-red-12',
    },
  },
})
