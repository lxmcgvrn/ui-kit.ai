'use client'

import type { ReactNode } from 'react'

import { ButtonCopy, ScrollArea } from '@ui-kit.ai/components'
import { useRef } from 'react'
import { twMerge } from 'tailwind-merge'

export interface CodeBlockProps {
  /** Highlighted markup, such as a Shiki `pre`. */
  children: ReactNode
  /** Merged into the frame's styles. */
  className?: string
  /** A filename or caption shown above the code. */
  title?: string
}

/** A highlighted snippet in a frame, with a copy button. */
export function CodeBlock({ children, className, title }: CodeBlockProps) {
  const body = useRef<HTMLDivElement>(null)

  return (
    <figure className={twMerge('border-default bg-base-raised relative my-4 overflow-hidden rounded-lg border text-sm', className)}>
      {title == null ? null : (
        <figcaption className='border-default text-lo-contrast border-b px-4 py-2 font-mono text-xs'>{title}</figcaption>
      )}
      <ScrollArea
        aria-label={title ?? 'Code'}
        className='p-4 [&_pre]:!bg-transparent'
        orientation='horizontal'
        ref={body}
        showShims
      >
        {children}
      </ScrollArea>
      <ButtonCopy
        aria-label='Copy code'
        className='absolute top-1 right-1'
        getValue={() => body.current?.textContent ?? ''}
        variant='tertiary'
      />
    </figure>
  )
}
