import type { ForwardedRef, ReactNode } from 'react'

import { tv, twMerge } from 'tailwind-variants'

import { Markdown } from '../markdown/markdown'

/* -----------------------------------------------------------------------------
 * Chat
 * ---------------------------------------------------------------------------*/

export interface ChatProps {
    /**
     * The messages, as {@linkcode ChatMessage} elements.
     */
    children: ReactNode
    /**
     * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
     */
    className?: string
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLElement>
}

/**
 * {@linkcode Chat} shows a conversation as a list of messages, with ours on the right and theirs on the left.
 */
export function Chat({ children, className, ref }: ChatProps) {
    return (
        <section
            className={twMerge('flex w-full flex-col gap-4', className)}
            ref={ref}
        >
            {children}
        </section>
    )
}
Chat.displayName = 'Chat'

/* -----------------------------------------------------------------------------
 * ChatMessage
 * ---------------------------------------------------------------------------*/

export interface ChatMessageProps {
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
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLElement>
}

/**
 * {@linkcode ChatMessage} is one message in a {@linkcode Chat}.
 */
export function ChatMessage({ className, content, id, origin, ref }: ChatMessageProps) {
    return (
        <section
            aria-labelledby={id}
            className={className}
            data-message-id={id}
            ref={ref}
            role='article'
        >
            <div
                className={messageBubbleStyles({
                    origin,
                })}
                id={id}
            >
                <Markdown>{content}</Markdown>
            </div>
        </section>
    )
}
ChatMessage.displayName = 'ChatMessage'

/**
 * Who sent a chat message: `us`, or `them`.
 */
export type ChatOrigin = 'them' | 'us'

const messageBubbleStyles = tv({
    base: ['text-hi-contrast relative px-3 py-2 md:max-w-4/5'],
    variants: {
        origin: {
            them: ['left-0'],
            us: ['bg-tint-hi-contrast right-0 justify-self-end-safe rounded-xl rounded-tr-none'],
        },
    },
})
