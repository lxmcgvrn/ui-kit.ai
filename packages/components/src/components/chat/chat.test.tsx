import { createRef } from 'react'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { Chat, ChatMessage } from './chat'

test('shows its messages in order', async () => {
    const screen = await render(
        <Chat>
            <ChatMessage
                content='Is it out?'
                id='1'
                origin='them'
            />
            <ChatMessage
                content='It is now'
                id='2'
                origin='us'
            />
        </Chat>
    )
    const messages = screen.getByRole('article')

    await expect.element(messages.nth(0)).toHaveTextContent('Is it out?')
    await expect.element(messages.nth(1)).toHaveTextContent('It is now')
})

test("shows a message's `content` as Markdown", async () => {
    const screen = await render(
        <ChatMessage
            content='See the [changelog](/changelog)'
            id='1'
            origin='us'
        />
    )

    await expect
        .element(screen.getByRole('link', { name: 'changelog' }))
        .toHaveAttribute('href', '/changelog')
})

test('names each message by its content', async () => {
    const screen = await render(
        <ChatMessage
            content='Is it out?'
            id='1'
            origin='them'
        />
    )

    await expect.element(screen.getByRole('article', { name: 'Is it out?' })).toBeInTheDocument()
})

test("allows overriding a chat's styles with `className`, and adds a message's", async () => {
    const message = (
        <ChatMessage
            className='mt-2'
            content='Hello'
            id='1'
            origin='us'
        />
    )
    const screen = await render(<Chat>{message}</Chat>)
    const chat = screen.container.firstElementChild
    expect(chat).toHaveClass('gap-4')

    await screen.rerender(<Chat className='gap-8'>{message}</Chat>)

    expect(chat).toHaveClass('gap-8')
    expect(chat).not.toHaveClass('gap-4')
    await expect.element(screen.getByRole('article')).toHaveClass('mt-2')
})

test('gives refs to each of its parts', async () => {
    const chat = createRef<HTMLElement>()
    const message = createRef<HTMLElement>()

    const screen = await render(
        <Chat ref={chat}>
            <ChatMessage
                content='Hello'
                id='1'
                origin='us'
                ref={message}
            />
        </Chat>
    )

    expect(chat.current).toBe(screen.container.firstElementChild)
    expect(message.current).toBe(screen.getByRole('article').element())
})
