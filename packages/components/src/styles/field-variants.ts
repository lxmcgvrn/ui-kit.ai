import { tv } from 'tailwind-variants'

export const fieldVariants = tv({
    base: [
        'text-hi-contrast text-sm',
        'focus-ring rounded-sm',
        'disabled:text-placeholder',
        'placeholder:text-placeholder',
        // invalid
        'invalid:error group-invalid:error',
        // A FieldGroup around it draws the border and background, and its edge rounds the corners.
        'in-data-field-group:rounded-none in-data-field-group:border-0 in-data-field-group:bg-transparent',
        // Its ring sits inside a row's edge, and gives way to the ring of a field's box.
        'in-data-[field-group=row]:focus-visible:-outline-offset-2',
        'in-data-[field-group=field]:focus-visible:outline-0',
    ],
    defaultVariants: {
        isBorderless: false,
    },
    variants: {
        isBorderless: {
            false: [
                [
                    'border-field border',
                    'bg-base',
                    'transition-colors',
                    // hover
                    'hover:[&:not([data-disabled])]:border-field-hover',
                    // focus visible
                    'focus-visible:border-field-hover',
                    'focus-visible:forced-colors:border-[ButtonBorder]',
                    // disabled
                    'disabled:border-default disabled:forced-colors:border-[GrayText]',
                    'forced-colors:border-[Highlight]',
                ],
            ],
            // The border keeps its place, so that a field is the same size with or without it.
            true: ['border border-transparent', 'bg-transparent'],
        },
    },
})
