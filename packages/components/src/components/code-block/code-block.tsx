import type { CSSProperties, HTMLProps, ReactNode, RefObject } from 'react'

import { Children, createContext, Fragment, isValidElement, memo, use, useRef } from 'react'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import type { ButtonCopyProps } from '../button-copy/button-copy'

import { joinLines, useHighlightedLines } from '../../lib/code-highlighter'
import { intentClass } from '../../lib/types/intent'
import { cardStyles } from '../../styles/card'
import { ButtonCopy } from '../button-copy/button-copy'
import { ScrollArea } from '../scroll-area/scroll-area'

/* -------------------------------------------------------------------------------------------------
 * Code block
 * -----------------------------------------------------------------------------------------------*/

export interface CodeBlockProps extends HTMLProps<HTMLElement> {
  /** `error` recolors the block, for a stack trace or failed output. */
  intent?: 'error'
}

/** A frame for code, made of a header, a body and a footer. */
export function CodeBlock({ className, intent, ...props }: CodeBlockProps) {
  const code = useRef<HTMLElement>(null)

  return (
    <CodeBlockContext value={code}>
      <figure
        {...props}
        className={twMerge(
          cardStyles(),
          'bg-surface-3 text-accent-12 text-sm',
          // Fills its slot in any layout, so long lines scroll instead of widening it.
          'w-full min-w-0',
          // A copy button placed straight in the block floats, and shows on hover or focus.
          '[&>button]:absolute [&>button]:end-1.5 [&>button]:top-1.5 [&>button]:z-20',
          '[&>button]:opacity-0 [&>button]:transition-opacity',
          'focus-within:[&>button]:opacity-100 hover:[&>button]:opacity-100 pointer-coarse:[&>button]:opacity-100',
          intentClass(intent),
          className
        )}
      />
    </CodeBlockContext>
  )
}
CodeBlock.displayName = 'CodeBlock'

/** Lets the copy button read the code the body renders. */
const CodeBlockContext = createContext<null | RefObject<HTMLElement | null>>(null)
CodeBlockContext.displayName = 'CodeBlockContext'

/* -------------------------------------------------------------------------------------------------
 * Code block header
 * -----------------------------------------------------------------------------------------------*/

export interface CodeBlockHeaderProps extends HTMLProps<HTMLElement> {}

/** A row above the code for a `CodeBlockTitle` and actions. */
export function CodeBlockHeader({ className, ...props }: CodeBlockHeaderProps) {
  return (
    <figcaption
      {...props}
      className={twMerge('border-accent-a4 text-accent-11 flex min-h-10 items-center gap-1 border-b ps-4 pe-1.5', className)}
    />
  )
}
CodeBlockHeader.displayName = 'CodeBlockHeader'

/* -------------------------------------------------------------------------------------------------
 * Code block title
 * -----------------------------------------------------------------------------------------------*/

export interface CodeBlockTitleProps extends HTMLProps<HTMLSpanElement> {}

/** A filename or label. It takes the header's spare room, and truncates. */
export function CodeBlockTitle({ className, ...props }: CodeBlockTitleProps) {
  return (
    <span
      {...props}
      className={twMerge('min-w-0 flex-1 truncate font-mono text-xs', className)}
    />
  )
}
CodeBlockTitle.displayName = 'CodeBlockTitle'

/* -------------------------------------------------------------------------------------------------
 * Code block copy button
 * -----------------------------------------------------------------------------------------------*/

export interface CodeBlockCopyButtonProps extends Omit<ButtonCopyProps, 'aria-label' | 'getValue'> {
  /** Defaults to "Copy code". */
  'aria-label'?: string
}

/** Copies the block's code, leaving out line numbers and diff markers. */
export function CodeBlockCopyButton({ 'aria-label': ariaLabel = 'Copy code', ...props }: CodeBlockCopyButtonProps) {
  const code = use(CodeBlockContext)

  return (
    <ButtonCopy
      variant='tertiary'
      {...props}
      aria-label={ariaLabel}
      getValue={() => code?.current?.textContent ?? ''}
    />
  )
}
CodeBlockCopyButton.displayName = 'CodeBlockCopyButton'

/* -------------------------------------------------------------------------------------------------
 * Code block body
 * -----------------------------------------------------------------------------------------------*/

export interface CodeBlockBodyProps {
  /** The code as a string, or one `CodeBlockLine`, or line of tokens, per line. */
  children: ReactNode

  /** Merged onto the scroll area, e.g. `max-h-72` to cap the height. */
  className?: string

  /** Highlights a string child, under a provider such as `ShikiProvider`. */
  language?: string

  /** Numbers each line. Copies and selections leave the numbers out. */
  lineNumbers?: boolean

  /** The number of the first line, for a snippet from the middle of a file. */
  startLine?: number

  /** Wraps long lines instead of scrolling them. */
  wrap?: boolean
}

/** The code itself, which scrolls or wraps. It always reads left to right. */
export function CodeBlockBody({ children, className, language, lineNumbers = false, startLine = 1, wrap = false }: CodeBlockBodyProps) {
  const code = use(CodeBlockContext)
  const highlighted = useHighlightedLines(typeof children === 'string' ? children : '', language)
  const lines = typeof children === 'string' ? highlighted.map(toLine) : Children.toArray(children).map(toLine)

  return (
    <ScrollArea
      aria-label='Code'
      className={className}
      dir='ltr'
      orientation={wrap ? 'vertical' : 'both'}
      showShims
    >
      <pre
        className={bodyStyles({ wrap })}
        data-line-numbers={lineNumbers || undefined}
        style={
          { '--code-digits': String(startLine + lines.length - 1).length, counterReset: `line ${String(startLine - 1)}` } as CSSProperties
        }
      >
        <code
          className={codeStyles({ wrap })}
          ref={code}
        >
          {joinLines(lines)}
        </code>
      </pre>
    </ScrollArea>
  )
}
CodeBlockBody.displayName = 'CodeBlockBody'

const bodyStyles = tv({
  base: [
    'py-3 font-mono',
    '[--code-marker:0px] [--code-numbers:0px]',
    'data-line-numbers:[--code-numbers:calc(var(--code-digits)*1ch+--spacing(6))]',
    // A column for diff markers, once a line has one.
    'has-data-[variant=added]:[--code-marker:2ch] has-data-[variant=removed]:[--code-marker:2ch]',
  ],
  variants: {
    wrap: {
      false: 'whitespace-pre',
      true: 'break-words whitespace-pre-wrap',
    },
  },
})

const codeStyles = tv({
  // A block sizes rows by the code's own font, whatever size the host gives `code`.
  base: 'block',
  variants: {
    wrap: {
      // As wide as the longest line, so tints span the whole scroll.
      false: 'w-max min-w-full',
      true: '',
    },
  },
})

/** Wraps text and fragments of tokens. Other elements are lines already. */
function toLine(line: ReactNode, index: number): ReactNode {
  // Not `type === CodeBlockLine`: hot reloads and duplicate copies break it.
  if (isValidElement(line) && line.type !== Fragment) return line

  return <CodeBlockLine key={index}>{line}</CodeBlockLine>
}

/* -------------------------------------------------------------------------------------------------
 * Code block line
 * -----------------------------------------------------------------------------------------------*/

export interface CodeBlockLineProps {
  /** The line's text or tokens. */
  children?: ReactNode

  /** Merged with the line's default styles. */
  className?: string

  /** Calls the line out, or marks it as added or removed in a diff. */
  variant?: 'added' | 'default' | 'highlighted' | 'removed'
}

/** One line of a `CodeBlockBody`. */
// Memoized: while code streams in, every line but the last keeps its props.
export const CodeBlockLine = memo(function CodeBlockLine({ children, className, variant = 'default' }: CodeBlockLineProps) {
  return (
    <span
      className={lineStyles({ className, variant })}
      data-variant={variant}
    >
      {children}
    </span>
  )
})
CodeBlockLine.displayName = 'CodeBlockLine'

const lineStyles = tv({
  base: [
    'relative inline-block w-full ps-[calc(--spacing(4)+var(--code-numbers)+var(--code-marker))] pe-4',
    // A blank line still takes a full row, for its number, marker and tint.
    'min-h-[1lh] align-top',
    '[counter-increment:line]',
    // Generated, so numbers and markers stay out of copies and selections.
    'after:text-neutral-10 after:absolute after:start-4 after:w-[calc(var(--code-digits)*1ch)] after:text-end',
    // Hidden from screen readers, which would read a number before every line.
    // Single quotes inside, as the build escapes double ones. The class formatter mangles them.
    // prettier-ignore
    "in-data-line-numbers:after:content-[counter(line)_/_'']",
    'before:text-accent-11 before:absolute before:start-[calc(--spacing(4)+var(--code-numbers))]',
  ],
  variants: {
    variant: {
      // prettier-ignore
      added: "success bg-tint-1 before:content-['+'_/_'added']",
      default: '',
      highlighted: 'bg-tint-1',
      // prettier-ignore
      removed: "error bg-tint-1 before:content-['−'_/_'removed']",
    },
  },
})

/* -------------------------------------------------------------------------------------------------
 * Code block footer
 * -----------------------------------------------------------------------------------------------*/

export interface CodeBlockFooterProps extends HTMLProps<HTMLDivElement> {}

/** A row below the code, e.g. for a "Show more" button. */
export function CodeBlockFooter({ className, ...props }: CodeBlockFooterProps) {
  return (
    <div
      {...props}
      className={twMerge('border-accent-a4 flex items-center gap-1 border-t p-1.5', className)}
    />
  )
}
CodeBlockFooter.displayName = 'CodeBlockFooter'
