'use client'

import type { ReactNode } from 'react'

import { ButtonCopy } from '@ui-kit.ai/components'
import { useRef } from 'react'
import { tv } from 'tailwind-variants'

const styles = tv({
  slots: {
    base: 'border-default bg-base-raised relative my-4 overflow-hidden rounded-lg border text-sm',
    body: 'overflow-x-auto p-4 [&_pre]:!bg-transparent',
    copy: 'absolute top-1 right-1',
    title: 'border-default text-lo-contrast border-b px-4 py-2 font-mono text-xs',
  },
})

export interface CodeBlockProps {
  /** Highlighted markup, such as a Shiki `pre`. */
  children: ReactNode
  /** A filename or caption shown above the code. */
  title?: string
}

/** A highlighted snippet in a frame, with a copy button. */
export function CodeBlock({ children, title }: CodeBlockProps) {
  const body = useRef<HTMLDivElement>(null)
  const { base, body: bodyStyles, copy, title: titleStyles } = styles()

  return (
    <figure className={base()}>
      {title == null ? null : <figcaption className={titleStyles()}>{title}</figcaption>}
      <div
        className={bodyStyles()}
        ref={body}
      >
        {children}
      </div>
      <ButtonCopy
        aria-label='Copy code'
        className={copy()}
        getValue={() => body.current?.textContent ?? ''}
        variant='tertiary'
      />
    </figure>
  )
}
