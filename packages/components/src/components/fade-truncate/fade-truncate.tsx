import type { ComponentProps } from 'react'

import { twMerge } from 'tailwind-merge'

export interface FadeTruncateProps extends ComponentProps<'span'> {}

/**
 * Keeps text to one line, and fades it out at the end once it overflows.
 * @remarks Fills its parent's width. `--fade-truncate-size` sets the fade, 2rem by default.
 */
export function FadeTruncate({ className, ...props }: FadeTruncateProps) {
  return (
    <span
      {...props}
      className={twMerge('block min-w-0 overflow-hidden whitespace-nowrap', className)}
      // index.css fades the text when this overflows.
      data-fade-truncate
    />
  )
}
FadeTruncate.displayName = 'FadeTruncate'
