import type { HTMLProps } from 'react'

import { twMerge } from 'tailwind-merge'

export interface SkeletonProps extends HTMLProps<HTMLDivElement> {}

/** An animated `Skeleton` component, for use as a loading placeholder. */
export function Skeleton(props: SkeletonProps) {
  return (
    <div
      {...props}
      className={twMerge(
        'shimmer bg-tint h-4 max-w-full rounded-sm [--shimmer-color:var(--theme-default-border-default)]',
        props.className
      )}
    />
  )
}
Skeleton.displayName = 'Skeleton'
