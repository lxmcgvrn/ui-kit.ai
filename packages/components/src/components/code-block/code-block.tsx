import type { ComponentProps } from 'react'

import { Highlighted } from '#highlighted'
import { twMerge } from 'tailwind-merge'

// The empty text stops screen readers from reading the numbers out.
const LINE_NUMBERS = "data-lines:before:content-[attr(data-lines)_/_'']"

/**
 * Formatted code, with syntax highlighting. It has no frame, so put it in a
 * `Card` for one.
 */
export function CodeBlock({
    children,
    className,
    language,
    showLineNumbers = false,
    ...props
}: Omit<ComponentProps<'pre'>, 'children'> & {
    /**
     * The code to show.
     */
    children: string
    /**
     * The language to highlight, such as `tsx`. The code is plain without one.
     */
    language?: string
    /**
     * Numbers each line. Copied code leaves the numbers out.
     */
    showLineNumbers?: boolean
}) {
    const code = children.trimEnd()

    return (
        <pre
            {...props}
            className={twMerge(
                'text-hi-contrast scrollbar-thin flex overflow-auto font-mono text-sm',
                '-outline-offset-2 outline-(--theme-default-bg-primary-hover) focus-visible:!outline-2',
                'data-lines:before:text-placeholder data-lines:before:me-4 data-lines:before:text-end',
                LINE_NUMBERS,
                className
            )}
            data-lines={showLineNumbers ? numberLines(code) : undefined}
            dir='ltr'
        >
            <code className={language != null ? `language-${language}` : undefined}>
                {language != null ? <Highlighted language={language}>{code}</Highlighted> : code}
            </code>
        </pre>
    )
}
CodeBlock.displayName = 'CodeBlock'

function numberLines(code: string) {
    return code
        .split('\n')
        .map((_, index) => index + 1)
        .join('\n')
}
