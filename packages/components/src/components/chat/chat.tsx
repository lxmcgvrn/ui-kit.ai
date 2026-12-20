import type { ReactNode } from 'react'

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
}

/**
 * {@linkcode Chat} shows a conversation as a list of messages, with ours on the right and theirs on the left.
 */
export function Chat({ children, className }: ChatProps) {
    return (
        <section className={twMerge('flex w-full flex-col gap-4', className)}>{children}</section>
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
}

/**
 * {@linkcode ChatMessage} is one message in a {@linkcode Chat}.
 */
export function ChatMessage({ className, content, id, origin }: ChatMessageProps) {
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

/**
 * Who sent a chat message: `us`, or `them`.
 */
export type ChatOrigin = 'them' | 'us'

const messageBubbleStyles = tv({
    base: ['text-hi-contrast relative px-3 py-2 md:max-w-4/5'],
    variants: {
        origin: {
            them: ['left-0'],
            us: ['bg-tint right-0 justify-self-end-safe rounded-xl rounded-tr-none'],
        },
    },
})
