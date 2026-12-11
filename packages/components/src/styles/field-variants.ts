import { tv } from 'tailwind-variants'

/** The box of a text field, date field or select: text, border and fill. */
export const fieldVariants = tv({
  base: [
    'text-hi-contrast h-8 rounded-lg text-base',
    'disabled:text-placeholder readonly:text-placeholder placeholder:text-placeholder',
    'invalid:error group-invalid:error',
  ],
  defaultVariants: {
    isBorderless: false,
  },
  variants: {
    isBorderless: {
      false: [
        'border-field bg-base border transition-colors',
        'hover:[&:not([data-disabled])]:border-field-hover',
        'focus-visible:border-field-hover focus-visible:forced-colors:border-[ButtonBorder]',
        'disabled:border-default disabled:forced-colors:border-[GrayText]',
        'forced-colors:border-[Highlight]',
      ],
      true: 'bg-transparent',
    },
  },
})
