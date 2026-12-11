import type { HTMLProps } from 'react'

import { twMerge } from 'tailwind-merge'

export interface SkeletonProps extends HTMLProps<HTMLDivElement> {}

/** An animated `Skeleton` component, for use as a loading placeholder. */
export function Skeleton(props: SkeletonProps) {
  return (
    <div
      {...props}
      className={twMerge('shimmer bg-neutral-4 h-4 max-w-full rounded-sm [--shimmer-color:var(--neutral-a3)]', props.className)}
    />
  )
}
Skeleton.displayName = 'Skeleton'
