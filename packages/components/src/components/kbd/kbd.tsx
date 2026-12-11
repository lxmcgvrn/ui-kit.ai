import type { HTMLProps } from 'react'

import { twMerge } from 'tailwind-merge'

export interface KbdProps extends HTMLProps<HTMLDivElement> {}

/** Signals that a keyboard shortcut is available for the user to use. */
export function Kbd(props: KbdProps) {
  return (
    <div
      {...props}
      className={twMerge(
        'w-min min-w-5 px-1 text-center align-text-bottom text-xs font-medium whitespace-nowrap',
        'border-neutral-a4 rounded-sm border border-b-2 bg-current/10 text-current/80',
        props.className
      )}
    />
  )
}
Kbd.displayName = 'Kbd'
