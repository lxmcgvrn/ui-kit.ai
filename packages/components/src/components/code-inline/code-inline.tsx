import type { ReactNode } from 'react'

import { twMerge } from 'tailwind-merge'

import { joinLines, useHighlightedLines } from '../../lib/code-highlighter'

export interface CodeInlineProps {
  /** The snippet as a string, or tokens that are already highlighted. */
  children: ReactNode

  /** Merged with the default inline code styles. */
  className?: string

  /** Highlights a string child, under a provider such as `ShikiProvider`. */
  language?: string
}

/** A snippet of code inside a line of prose. It always reads left to right. */
export function CodeInline({ children, className, language }: CodeInlineProps) {
  const lines = useHighlightedLines(typeof children === 'string' ? children : '', language)

  return (
    <code
      className={twMerge('bg-neutral-4 text-neutral-12 rounded-sm px-1 py-0.5', className)}
      dir='ltr'
    >
      {typeof children === 'string' ? joinLines(lines) : children}
    </code>
  )
}
CodeInline.displayName = 'CodeInline'
