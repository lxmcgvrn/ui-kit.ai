import type { MDXComponents } from 'mdx/types'
import type { ComponentProps, ReactElement } from 'react'
import type { Props as DocgenProps } from 'react-docgen-typescript'

import {
    Card,
    CardBody,
    CodeBlock,
    CodeInline,
    Heading,
    Link,
    Markdown,
} from '@ui-kit.ai/components'
import propTypes from '@ui-kit.ai/metadata/prop-types.json'

import { Article } from './components/article'
import { Preview } from './components/preview'
import { PropsTable } from './components/props-table'

// Looks the same as the library's `Markdown`, which can't render MDX.
const mdxComponents: MDXComponents = {
    a: ({ children, href }: ComponentProps<'a'>) => (
        <Link
            className='text-hi-contrast hover:text-lo-contrast'
            href={href}
        >
            {children}
        </Link>
    ),
    Article,
    code: ({ children }: { children: string }) => (
        <CodeInline language='plaintext'>{children}</CodeInline>
    ),
    h1: (props: ComponentProps<'h1'>) => <Heading {...props} level={1} />,
    h2: (props: ComponentProps<'h2'>) => <Heading {...props} level={2} />,
    h3: (props: ComponentProps<'h3'>) => (
        <Heading
            {...props}
            className='mb-6'
            level={3}
        />
    ),
    h4: (props: ComponentProps<'h4'>) => <Heading {...props} level={4} />,
    h5: (props: ComponentProps<'h5'>) => <Heading {...props} level={5} />,
    h6: (props: ComponentProps<'h6'>) => <Heading {...props} level={6} />,
    li: ({ children }: ComponentProps<'li'>) => <li className='my-2'>{children}</li>,
    Markdown,
    ol: ({ children }: ComponentProps<'ol'>) => (
        <ol className='my-4 list-outside list-decimal pl-4'>{children}</ol>
    ),
    // A code block is a `code` inside a `pre`, with its language as a class.
    pre: ({ children }: { children: ReactElement<{ children: string; className?: string }> }) => (
        <Card className='my-8'>
            <CardBody>
                <CodeBlock
                    className={children.props.className}
                    language={children.props.className?.replace('language-', '') ?? 'plaintext'}
                    showLineNumbers={false}
                >
                    {children.props.children}
                </CodeBlock>
            </CardBody>
        </Card>
    ),
    Preview,
    Props,
    ul: ({ children }: ComponentProps<'ul'>) => (
        <ul className='my-4 list-outside list-disc pl-4'>{children}</ul>
    ),
}

/** Next's hook for the components every `page.mdx` renders with. */
export function useMDXComponents(components: MDXComponents): MDXComponents {
    return { ...components, ...mdxComponents }
}

/** A component's props table. */
function Props({ component }: { component: string }) {
    const docs = propTypes.find((doc) => doc.displayName === component)
    if (docs == null) throw new Error(`Props not found for ${component}`)

    return (
        <div className='mb-8'>
            <PropsTable props={docs.props as unknown as DocgenProps} />
        </div>
    )
}
