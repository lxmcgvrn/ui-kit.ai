import { tv } from 'tailwind-variants'

export const tagVariants = tv({
    base: [
        'h-6 min-w-6',
        'text-center text-sm font-medium',
        // 'shadow-xs',
        'inline-flex shrink-0 items-center justify-center gap-1.5',
        'rounded-full border',
        '[&_svg]:size-3 [&_svg]:shrink-0',
        // padding
        'px-3 py-1.5',
        '[&:has([data-slot=slot-left])]:pl-1.5',
        '[&:has([data-slot=slot-right])]:pr-1.5',
        // interactivity
        '[&:is(a,button)]:hover:bg-[--bg-hover]',
        '[&:is(a,button)]:pressed:bg-[--bg-pressed]',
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
            default: [
                'bg-tint/80 border-field text-lo-contrast',
                'hover:bg-tint',
                'pressed:bg-tint',
            ],
            solid: [
                'bg-primary border-field text-accent',
                'hover:bg-primary-hover hover:border:accent-light',
                'pressed:accent-dark pressed:border-accent-dark',
            ],
        },
    },
})
