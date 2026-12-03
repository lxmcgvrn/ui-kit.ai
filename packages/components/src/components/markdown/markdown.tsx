import type { Element } from 'hast'
import type { JSX } from 'react'

import ReactMarkdown, { type Components as ReactMarkdownComponents, type Options as ReactMarkdownOptions } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { twMerge } from 'tailwind-merge'

import { CodeBlock, CodeBlockBody, CodeBlockCopyButton } from '../code-block/code-block'
import { CodeInline } from '../code-inline/code-inline'
import { Heading } from '../heading/heading'
import { Link } from '../link/link'

/** A fence: `pre` holds one `code`, whose class names the language. */
function MarkdownPre({ node }: JSX.IntrinsicElements['pre'] & { node?: Element | undefined }) {
  const code = node?.children[0]
  if (code?.type !== 'element') return null

  // `className` is a list, which `String` joins with commas.
  const language = /language-([^\s,]+)/.exec(String(code.properties.className))?.[1]
  const source = code.children.map((child) => (child.type === 'text' ? child.value : '')).join('')

  return (
    <CodeBlock className='my-4'>
      <CodeBlockCopyButton />
      <CodeBlockBody language={language}>{source}</CodeBlockBody>
    </CodeBlock>
  )
}
MarkdownPre.displayName = 'MarkdownPre'

const COMPONENTS = {
  a({ children, href }) {
    return (
      <Link
        className='text-hi-contrast hover:text-lo-contrast underline decoration-dotted'
        href={href}
      >
        {children}
      </Link>
    )
  },
  code: ({ children }) => <CodeInline>{children}</CodeInline>,
  h1: ({ node: _node, ...props }) => (
    <Heading
      {...props}
      className={twMerge('mb-4', props.className)}
      level={1}
    />
  ),
  h2: ({ node: _node, ...props }) => (
    <Heading
      {...props}
      className={twMerge('mb-4', props.className)}
      level={2}
    />
  ),
  h3: ({ node: _node, ...props }) => (
    <Heading
      {...props}
      className={twMerge('mb-4', props.className)}
      level={3}
    />
  ),
  h4: ({ node: _node, ...props }) => (
    <Heading
      {...props}
      className={twMerge('mb-4', props.className)}
      level={4}
    />
  ),
  h5: ({ node: _node, ...props }) => (
    <Heading
      {...props}
      className={twMerge('mb-4', props.className)}
      level={5}
    />
  ),
  h6: ({ node: _node, ...props }) => (
    <Heading
      {...props}
      className={twMerge('mb-4', props.className)}
      level={6}
    />
  ),
  img({ alt, src }) {
    return (
      <img
        alt={alt}
        className='h-auto max-w-full'
        src={src}
      />
    )
  },
  li: ({ node: _node, ...props }) => (
    <li
      {...props}
      className={twMerge('my-2', props.className)}
    />
  ),
  ol: ({ node: _node, ...props }) => (
    <ol
      {...props}
      className={twMerge('my-4 list-outside list-decimal pl-4', props.className)}
    />
  ),
  pre: MarkdownPre,
  ul: ({ node: _node, ...props }) => (
    <ul
      {...props}
      className={twMerge('my-4 list-outside list-disc pl-4', props.className)}
    />
  ),
} satisfies ReactMarkdownComponents

export interface MarkdownProps {
  /** The markdown source to render. */
  children: string

  /** Classes applied to the wrapping element. */
  className?: string

  /** Forwarded to `react-markdown` for plugins or component overrides. */
  options?: ReactMarkdownOptions
}

/** Renders a markdown string using this design system's typography. */
export function Markdown({ children, className, options }: MarkdownProps) {
  return (
    <div className={className}>
      <ReactMarkdown
        components={COMPONENTS}
        remarkPlugins={[remarkGfm]}
        {...options}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}
Markdown.displayName = 'Markdown'
