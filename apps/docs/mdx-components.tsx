import type { MDXComponents } from 'mdx/types'
import type { ComponentProps, ReactNode } from 'react'

import { ComponentPreview } from '#components/component-preview'
import { PropsTable } from '#components/props-table'
import { ButtonThemeEditor } from '#components/theme-editor'
import {
  CardDescription,
  CardHeader,
  CardLink,
  CardTitle,
  CodeBlock,
  CodeBlockBody,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeInline,
  Heading,
  Link,
  Separator,
} from '@ui-kit.ai/components'
import { highlight } from '@ui-kit.ai/components/shiki'
import { LucideInfo, LucideTriangleAlert } from 'lucide-react'
import { isValidElement } from 'react'
import { tv } from 'tailwind-variants'

const headingStyles = tv({
  base: 'scroll-mt-20',
  variants: {
    level: {
      2: 'mt-12',
      3: 'mt-8',
    },
  },
})

const calloutStyles = tv({
  base: 'border-default bg-tint my-4 flex gap-3 rounded-lg border p-3 text-sm [&_p]:mb-0',
  defaultVariants: { type: 'info' },
  variants: {
    // Intent classes recolor the border and text from the theme.
    type: {
      info: 'info',
      warn: 'warning',
    },
  },
})

/** Next's hook for the components every `page.mdx` renders with. */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...mdxComponents, ...components }
}

const mdxComponents: MDXComponents = {
  a: ({ children, href }: ComponentProps<'a'>) => <Link href={href}>{children}</Link>,
  ButtonThemeEditor,
  Callout,
  Card,
  Cards: (props) => (
    <div
      {...props}
      className='my-4 grid gap-3 sm:grid-cols-2'
    />
  ),
  code: ({ children }: ComponentProps<'code'>) => <CodeInline>{children}</CodeInline>,
  ComponentPreview,
  h2: anchoredHeading(2),
  h3: anchoredHeading(3),
  hr: () => <Separator className='my-8' />,
  li: (props) => (
    <li
      {...props}
      className='mb-1'
    />
  ),
  ol: (props) => (
    <ol
      {...props}
      className='mb-4 list-decimal ps-6'
    />
  ),
  pre: CodeFence,
  PropsTable,
  table: (props) => (
    <table
      {...props}
      className='mb-4 w-full text-sm'
    />
  ),
  td: (props) => (
    <td
      {...props}
      className='border-default border-b px-2 py-1.5'
    />
  ),
  th: (props) => (
    <th
      {...props}
      className='border-default text-hi-contrast border-b px-2 py-1.5 text-start font-medium'
    />
  ),
  ul: (props) => (
    <ul
      {...props}
      className='mb-4 list-disc ps-6'
    />
  ),
}

/** A heading that links to itself; `rehype-slug` gives it the `id`. */
function anchoredHeading(level: 2 | 3) {
  return function AnchoredHeading({ children, id = '' }: ComponentProps<'h2'>) {
    return (
      <Heading
        className={headingStyles({ level })}
        id={id}
        level={level}
      >
        <a
          className='text-inherit no-underline'
          href={`#${id}`}
        >
          {children}
        </a>
      </Heading>
    )
  }
}

/** An aside: a tip by default, or a warning with `type='warn'`. */
function Callout({ children, title, type }: { children: ReactNode; title?: string; type?: 'info' | 'warn' }) {
  const Icon = type === 'warn' ? LucideTriangleAlert : LucideInfo

  return (
    <div className={calloutStyles({ type })}>
      <Icon className='mt-0.5 size-4 shrink-0' />
      <div>
        {title == null ? null : <p className='text-hi-contrast mb-1 font-medium'>{title}</p>}
        {children}
      </div>
    </div>
  )
}

/** A link to another page, as a card. */
function Card({ description, href, title }: { description: string; href: string; title: string }) {
  return (
    <CardLink href={href}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
    </CardLink>
  )
}

/** A fence, highlighted on the server: `pre` holds one `code` naming the language. */
async function CodeFence({ children, title }: ComponentProps<'pre'>) {
  if (!isValidElement<ComponentProps<'code'>>(children)) return null

  const language = /language-(\S+)/.exec(children.props.className ?? '')?.[1]
  const { children: code } = children.props
  const source = typeof code === 'string' ? code : ''

  return (
    <CodeBlock className='my-4'>
      {title == null ? (
        <CodeBlockCopyButton />
      ) : (
        <CodeBlockHeader>
          <CodeBlockTitle>{title}</CodeBlockTitle>
          <CodeBlockCopyButton />
        </CodeBlockHeader>
      )}
      <CodeBlockBody>{language == null ? source : await highlight(source, language)}</CodeBlockBody>
    </CodeBlock>
  )
}
