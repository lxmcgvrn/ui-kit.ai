import type { ReactNode } from 'react'

import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { Markdown } from '../markdown/markdown'

/**
 * Who sent a chat message: `us`, or `them`.
 */
type ChatOrigin = 'them' | 'us'

const messageBubbleStyles = tv({
    base: ['text-hi-contrast relative px-3 py-2 md:max-w-4/5'],
    variants: {
        origin: {
            them: ['justify-self-start-safe left-0'],
            us: ['bg-tint right-0 justify-self-end-safe rounded-xl rounded-tr-none'],
        },
    },
})

/**
 * A list of chat messages.
 */
export function Chat({
    children,
    className,
}: {
    /**
     * The messages, as {@linkcode ChatMessage} elements.
     */
    children: ReactNode
    /**
     * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
     */
    className?: string
}) {
    return (
        <section className={twMerge('flex w-full flex-col gap-4', className)}>{children}</section>
    )
}
Chat.displayName = 'Chat'

/**
 * One message in a {@linkcode Chat}.
 */
export function ChatMessage({
    className,
    content,
    id,
    origin,
}: {
    /**
     * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
     */
    className?: string
    /**
     * The message, as Markdown.
     */
    content: string
    /**
     * A unique id for the message.
     */
    id: string
    /**
     * Who sent the message. Messages from `us` are shown on the right, in a bubble.
     */
    origin: ChatOrigin
}) {
    return (
        <section
            aria-labelledby={id}
            className={className}
            data-message-id={id}
            role='article'
        >
            <div
                className={messageBubbleStyles({
                    origin,
                })}
            >
                <Markdown>{content}</Markdown>
            </div>
        </section>
    )
}
ChatMessage.displayName = 'ChatMessage'
