import { tv } from 'tailwind-variants'

/** The box of a text field, date field or select: text, border and fill. */
export const fieldVariants = tv({
  base: [
    'text-accent-12 h-8 rounded-lg text-base',
    'disabled:text-neutral-10 readonly:text-neutral-10 placeholder:text-neutral-10',
    'invalid:error group-invalid:error',
  ],
  defaultVariants: {
    isBorderless: false,
  },
  variants: {
    isBorderless: {
      false: [
        'border-accent-a5 bg-accent-4 border transition-colors',
        'hover:[&:not([data-disabled])]:border-accent-a6 hover:[&:not([data-disabled])]:bg-accent-5',
        'focus-visible:border-accent-a6 focus-visible:forced-colors:border-[ButtonBorder]',
        'disabled:border-accent-a4 disabled:forced-colors:border-[GrayText]',
        'forced-colors:border-[Highlight]',
      ],
      true: 'bg-transparent',
    },
  },
})
