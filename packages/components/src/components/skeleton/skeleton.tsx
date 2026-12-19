import type { HTMLProps } from 'react'

import { twMerge } from 'tailwind-variants'

export interface SkeletonProps extends HTMLProps<HTMLDivElement> {}

/**
 * {@linkcode Skeleton} is an animated placeholder in the shape of content that's still loading, such as text.
 */
export function Skeleton(props: SkeletonProps) {
    return (
        <div
            {...props}
            className={twMerge(
                'animate-pulse',
                'h-4 max-w-full',
                'rounded-sm',
                'bg-tint bg-position-x:[180%] bg-gradient-to-r bg-size-[200%_100%]',
                'from-(--theme-default-bg-tint) via-(--theme-default-bg-tint) to-(--theme-default-bg-tint)',
                props.className
            )}
        />
    )
}
Skeleton.displayName = 'Skeleton'
