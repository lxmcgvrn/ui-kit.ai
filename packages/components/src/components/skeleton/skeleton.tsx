import type { HTMLProps } from 'react'

import { twMerge } from 'tailwind-merge'

export interface SkeletonProps extends HTMLProps<HTMLDivElement> {}

/** An animated `Skeleton` component, for use as a loading placeholder. */
export function Skeleton(props: SkeletonProps) {
  return (
    <div
      {...props}
      className={twMerge(
        'animate-shimmer h-4 max-w-full rounded-sm',
        'bg-tint-1 via-accent-a3 bg-linear-to-r from-transparent to-transparent bg-size-[200%_100%]',
        props.className
      )}
    />
  )
}
Skeleton.displayName = 'Skeleton'
