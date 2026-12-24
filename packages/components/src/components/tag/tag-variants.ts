import { tv } from 'tailwind-variants'

export const tagVariants = tv({
    base: [
        'text-center text-sm font-medium',
        // 'shadow-xs',
        'inline-flex shrink-0 items-center justify-center gap-1.5',
        'focus-ring rounded-full border',
        'svg-lh',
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
                'bg-tint-hi-contrast/80 border-md-contrast text-lo-contrast',
                'data-hovered:bg-tint-hi-contrast',
                'pressed:bg-tint-hi-contrast',
            ],
            solid: [
                'bg-primary border-md-contrast text-accent',
                'data-hovered:bg-primary-hover',
                'pressed:bg-primary',
            ],
        },
    },
})
