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
                'bg-tint-hi-contrast',
                props.className
            )}
        />
    )
}
Skeleton.displayName = 'Skeleton'
