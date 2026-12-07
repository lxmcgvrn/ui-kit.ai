import { tv } from 'tailwind-variants'

export const fieldVariants = tv({
  base: [
    'h-8',
    'text-accent-12 text-base',
    'rounded-lg',
    'disabled:text-neutral-10',
    'readonly:text-neutral-10',
    'placeholder:text-neutral-10',
    // invalid
    'invalid:error group-invalid:error',
  ],
  defaultVariants: {
    isBorderless: false,
  },
  variants: {
    isBorderless: {
      false: [
        [
          'border-accent-a5 border',
          'bg-tint-1',
          'transition-colors',
          // hover
          'hover:[&:not([data-disabled])]:border-accent-a6 hover:[&:not([data-disabled])]:bg-tint-2',
          // focus visible
          'focus-visible:border-accent-a6',
          'focus-visible:forced-colors:border-[ButtonBorder]',
          // disabled
          'disabled:border-accent-a4 disabled:forced-colors:border-[GrayText]',
          'forced-colors:border-[Highlight]',
        ],
      ],
      true: ['bg-transparent'],
    },
  },
})
