import type { MDXComponents } from 'mdx/types'
import type { ComponentProps, ReactNode } from 'react'

import { CodeBlock } from '@/components/code-block'
import { ComponentPreview } from '@/components/component-preview'
import { PropsTable } from '@/components/props-table'
import { ButtonThemeEditor } from '@/components/theme-editor'
import { CardDescription, CardHeader, CardLink, CardTitle, Heading, Link, Separator } from '@ui-kit.ai/components'
import { LucideInfo, LucideTriangleAlert } from 'lucide-react'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

const prose = tv({
  slots: {
    anchor: 'text-inherit no-underline',
    callout: 'border-default bg-tint my-4 flex gap-3 rounded-lg border p-3 text-sm [&_p]:mb-0',
    calloutTitle: 'text-hi-contrast mb-1 font-medium',
    cards: 'my-4 grid gap-3 sm:grid-cols-2',
    h2: 'mt-12 scroll-mt-20',
    h3: 'mt-8 scroll-mt-20',
    li: 'mb-1',
    ol: 'mb-4 list-decimal ps-6',
    table: 'mb-4 w-full text-sm',
    td: 'border-default border-b px-2 py-1.5',
    th: 'border-default text-hi-contrast border-b px-2 py-1.5 text-start font-medium',
    ul: 'mb-4 list-disc ps-6',
  },
})

const styles = prose()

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
      className={styles.cards()}
    />
  ),
  ComponentPreview,
  h2: anchoredHeading(2),
  h3: anchoredHeading(3),
  hr: () => <Separator className='my-8' />,
  li: (props) => (
    <li
      {...props}
      className={styles.li()}
    />
  ),
  ol: (props) => (
    <ol
      {...props}
      className={styles.ol()}
    />
  ),
  pre: ({ title, ...props }: ComponentProps<'pre'>) => (
    <CodeBlock title={title}>
      <pre {...props} />
    </CodeBlock>
  ),
  PropsTable,
  table: (props) => (
    <table
      {...props}
      className={styles.table()}
    />
  ),
  td: (props) => (
    <td
      {...props}
      className={styles.td()}
    />
  ),
  th: (props) => (
    <th
      {...props}
      className={styles.th()}
    />
  ),
  ul: (props) => (
    <ul
      {...props}
      className={styles.ul()}
    />
  ),
}

/** A heading that links to itself; `rehype-slug` gives it the `id`. */
function anchoredHeading(level: 2 | 3) {
  return function AnchoredHeading({ children, id = '' }: ComponentProps<'h2'>) {
    return (
      <Heading
        className={level === 2 ? styles.h2() : styles.h3()}
        id={id}
        level={level}
      >
        <a
          className={styles.anchor()}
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
    <div className={twMerge(styles.callout(), type === 'warn' ? 'warning' : 'info')}>
      <Icon className='mt-0.5 size-4 shrink-0' />
      <div>
        {title == null ? null : <p className={styles.calloutTitle()}>{title}</p>}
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
