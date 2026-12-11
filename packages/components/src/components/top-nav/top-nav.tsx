import type { HTMLProps } from 'react'

import { twMerge } from 'tailwind-merge'

export interface TopNavProps extends HTMLProps<HTMLElement> {
  /** Sticks the nav to the top of the page. Defaults to `true`. */
  sticky?: boolean
}

/** A ready-made nav bar for the top of the page. */
export function TopNav({ className, sticky = true, ...props }: TopNavProps) {
  return (
    <nav
      {...props}
      className={twMerge(
        sticky && 'sticky top-0 z-50',
        'bg-neutral-1/10',
        'border-neutral-a4 h-12 border-b',
        'flex items-center justify-between',
        'px-6 py-2',
        className
      )}
      data-top-nav
    />
  )
}
TopNav.displayName = 'TopNav'
