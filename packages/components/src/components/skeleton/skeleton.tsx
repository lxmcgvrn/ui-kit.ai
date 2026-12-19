import type { HTMLProps } from 'react'

import { tv } from 'tailwind-variants'

export interface SkeletonProps extends HTMLProps<HTMLDivElement> {}

/**
 * {@linkcode Skeleton} is an animated placeholder in the shape of content that's still loading, such as text.
 */
export function Skeleton(props: SkeletonProps) {
    return (
        <div
            {...props}
            className={skeletonStyles({ className: props.className })}
        />
    )
}
Skeleton.displayName = 'Skeleton'

const skeletonStyles = tv({
    base: [
        'animate-pulse',
        'h-4 max-w-full',
        'rounded-sm',
        'bg-tint bg-linear-to-r bg-size-[200%_100%]',
        'from-(--theme-default-bg-tint)',
        'via-(--theme-default-bg-tint)',
        'to-(--theme-default-bg-tint)',
    ],
})
