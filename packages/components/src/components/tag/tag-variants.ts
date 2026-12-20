import { tv } from 'tailwind-variants'

export const tagVariants = tv({
    base: [
        'min-w-6',
        'text-center text-sm font-medium',
        // 'shadow-xs',
        'inline-flex shrink-0 items-center justify-center gap-1.5',
        'rounded-full border',
        '[&_svg]:h-lh [&_svg]:w-[1em] [&_svg]:shrink-0',
        // padding
        'px-3 py-px',
        'has-data-[slot=slot-left]:pl-1.5',
        'has-data-[slot=slot-right]:pr-1.5',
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
        // `data-hovered` comes from React Aria, so `Tag` itself, which isn't interactive, doesn't react.
        variant: {
            default: [
                'bg-tint/80 border-field text-lo-contrast',
                'data-hovered:bg-tint',
                'pressed:bg-tint',
            ],
            solid: [
                'bg-primary border-field text-accent',
                'data-hovered:bg-primary-hover',
                'pressed:bg-primary',
            ],
        },
    },
})
