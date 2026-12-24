import { tv } from 'tailwind-variants'

export const fieldVariants = tv({
    base: [
        'text-hi-contrast text-sm',
        'focus-ring rounded-sm',
        'disabled:text-placeholder',
        'placeholder:text-placeholder',
        // invalid
        'invalid:error group-invalid:error',
        'in-data-field-group:rounded-none in-data-field-group:border-0 in-data-field-group:bg-transparent',
        'in-data-field-group:focus-visible:outline-0',
    ],
    defaultVariants: {
        isBorderless: false,
    },
    variants: {
        isBorderless: {
            false: [
                [
                    'border-md-contrast border',
                    'bg-base',
                    'transition-colors',
                    // hover
                    'hover:[&:not([data-disabled])]:border-hi-contrast',
                    // focus visible
                    'focus-visible:border-hi-contrast',
                    'focus-visible:forced-colors:border-[ButtonBorder]',
                    // disabled
                    'disabled:border-lo-contrast disabled:forced-colors:border-[GrayText]',
                    'forced-colors:border-[Highlight]',
                ],
            ],
            // The border keeps its place, so that a field is the same size with or without it.
            true: ['border border-transparent', 'bg-transparent'],
        },
    },
})
