import { Highlighted } from '#highlighted'
import { twMerge } from 'tailwind-merge'

/**
 * Code inside a line of text, with syntax highlighting.
 */
export function CodeInline({
    children,
    className,
    language,
}: {
    /**
     * The code to show.
     */
    children: string
    /**
     * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
     */
    className?: string
    /**
     * The language to highlight, such as `tsx`. The code is plain without one.
     */
    language?: string
}) {
    return (
        <code
            className={twMerge(
                'bg-tint text-hi-contrast rounded-sm px-1 py-0.25 text-[92%]',
                language != null && `language-${language}`,
                className
            )}
            dir='ltr'
        >
            {language != null ? (
                <Highlighted language={language}>{children}</Highlighted>
            ) : (
                children
            )}
        </code>
    )
}
CodeInline.displayName = 'CodeInline'
