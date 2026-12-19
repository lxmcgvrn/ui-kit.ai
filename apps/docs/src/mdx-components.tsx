import type { MDXComponents } from 'mdx/types'
import type { ComponentProps, ReactElement } from 'react'

import {
    Card,
    CodeBlock,
    CodeInline,
    CopyButton,
    Heading,
    Link,
    Markdown,
} from '@ui-kit.ai/components'

import { Article } from './components/article'
import { ComponentHeader } from './components/component-header'
import { ComponentPreview } from './components/component-preview/component-preview'
import { PropsTable } from './components/props-table/props-table'
import { getComponent } from './lib/components'
import { getElement, GLOBAL_ATTRIBUTES } from './lib/elements'

// Looks the same as the library's `Markdown`, which can't render MDX.
const mdxComponents: MDXComponents = {
    a: Anchor,
    Article,
    code: ({ children }: { children: string }) => <CodeInline>{children}</CodeInline>,
    ComponentHeader,
    ComponentPreview,
    h1: (props: ComponentProps<'h1'>) => (
        <Heading
            {...props}
            level={1}
        />
    ),
    h2: (props: ComponentProps<'h2'>) => (
        <Heading
            {...props}
            level={2}
        />
    ),
    h3: (props: ComponentProps<'h3'>) => (
        <Heading
            {...props}
            className='mb-6'
            level={3}
        />
    ),
    h4: (props: ComponentProps<'h4'>) => (
        <Heading
            {...props}
            level={4}
        />
    ),
    h5: (props: ComponentProps<'h5'>) => (
        <Heading
            {...props}
            level={5}
        />
    ),
    h6: (props: ComponentProps<'h6'>) => (
        <Heading
            {...props}
            level={6}
        />
    ),
    li: ({ children }: ComponentProps<'li'>) => <li className='my-2'>{children}</li>,
    Markdown,
    ol: ({ children }: ComponentProps<'ol'>) => (
        <ol className='my-4 list-outside list-decimal pl-4'>{children}</ol>
    ),
    pre: CodeFence,
    Props,
    ul: ({ children }: ComponentProps<'ul'>) => (
        <ul className='my-4 list-outside list-disc pl-4'>{children}</ul>
    ),
}

/** Next's hook for the components every `page.mdx` renders with. */
export function useMDXComponents(components: MDXComponents): MDXComponents {
    return { ...components, ...mdxComponents }
}

function Anchor({ children, href }: ComponentProps<'a'>) {
    return (
        <Link
            className='text-hi-contrast hover:text-lo-contrast'
            href={href}
            // Other sites open in a new tab.
            target={href?.startsWith('http') === true ? '_blank' : undefined}
        >
            {children}
        </Link>
    )
}

/** A code block: a `code` inside a `pre`, with its language as a class. */
function CodeFence({
    children,
}: {
    children: ReactElement<{ children: string; className?: string }>
}) {
    const { children: code, className } = children.props

    return (
        <Card className='my-8 flex items-start'>
            <CodeBlock
                className='min-w-0 flex-1 p-4'
                language={className?.replace('language-', '')}
            >
                {code}
            </CodeBlock>
            <CopyButton
                className='m-1.5'
                value={code}
            />
        </Card>
    )
}

function ElementLink({ component }: { component: string }) {
    const { href, name } = getElement(component)
    return (
        <Anchor href={href}>{name.startsWith('<') ? <CodeInline>{name}</CodeInline> : name}</Anchor>
    )
}

/** A component's props table, and the props it passes on to its element. */
function Props({ component }: { component: string }) {
    const { elementProps, props } = getComponent(component)
    const takes = props.length > 0 ? 'Also takes' : 'Takes'

    return (
        <div className='mb-8'>
            {props.length > 0 && <PropsTable props={props} />}
            {elementProps === 'all' && (
                <p className='mt-4'>
                    {takes} the standard props of its <ElementLink component={component} /> element.
                </p>
            )}
            {elementProps === 'global' && (
                <p className='mt-4'>
                    {takes} the <Anchor href={GLOBAL_ATTRIBUTES}>attributes</Anchor> and events that
                    every element does.
                </p>
            )}
            {elementProps === 'none' && props.length === 0 && (
                <p className='mt-4'>Takes no props.</p>
            )}
        </div>
    )
}
