import type { ForwardedRef, ReactElement, ReactNode } from 'react'

import ReactMarkdown, {
    type Components as ReactMarkdownComponents,
    type Options as ReactMarkdownOptions,
} from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { twMerge } from 'tailwind-variants'

import { Card } from '../card/card'
import { CodeBlock } from '../code-block/code-block'
import { CodeInline } from '../code-inline/code-inline'
import { CopyButton } from '../copy-button/copy-button'
import { Heading } from '../heading/heading'
import { Link } from '../link/link'

export interface MarkdownProps {
    /**
     * The Markdown to render.
     */
    children: string
    /**
     * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
     */
    className?: string
    /**
     * Options for [`react-markdown`](https://github.com/remarkjs/react-markdown#options).
     */
    options?: ReactMarkdownOptions
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode Markdown} renders Markdown, with GitHub's extensions, such as tables, in the library's styles.
 */
export function Markdown({ children, className, options, ref }: MarkdownProps) {
    return (
        <div
            className={className}
            ref={ref}
        >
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

/**
 * A code block: a `pre` around one `code`, whose class names the language.
 */
function MarkdownPre({ children }: { children?: ReactNode }) {
    const { children: code = '', className = '' } = (
        children as ReactElement<{ children?: ReactNode; className?: string }>
    ).props

    // A plugin in `options` has already highlighted it.
    if (typeof code !== 'string') {
        return (
            <pre className='my-8 overflow-auto'>
                <code className={className}>{code}</code>
            </pre>
        )
    }

    return (
        <Card className='my-8 flex items-start'>
            <CodeBlock
                className='m-4 min-w-0 flex-1'
                language={/language-(\S+)/.exec(className)?.[1]}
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
    code: ({ children }) => <CodeInline>{String(children)}</CodeInline>,
    h1: ({ node: _node, ...props }) => (
        <Heading
            {...props}
            className={twMerge(props.className, 'mb-4')}
            level={1}
        />
    ),
    h2: ({ node: _node, ...props }) => (
        <Heading
            {...props}
            className={twMerge(props.className, 'mb-4')}
            level={2}
        />
    ),
    h3: ({ node: _node, ...props }) => (
        <Heading
            {...props}
            className={twMerge(props.className, 'mb-4')}
            level={3}
        />
    ),
    h4: ({ node: _node, ...props }) => (
        <Heading
            {...props}
            className={twMerge(props.className, 'mb-4')}
            level={4}
        />
    ),
    h5: ({ node: _node, ...props }) => (
        <Heading
            {...props}
            className={twMerge(props.className, 'mb-4')}
            level={5}
        />
    ),
    h6: ({ node: _node, ...props }) => (
        <Heading
            {...props}
            className={twMerge(props.className, 'mb-4')}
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
