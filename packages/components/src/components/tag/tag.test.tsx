import { createRef } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Tag } from './tag'
import { TagButton } from './tag-button'
import { TagLink } from './tag-link'

describe.each([
    { Component: Tag, name: 'Tag' },
    { Component: TagButton, name: 'TagButton' },
    { Component: TagLink, name: 'TagLink' },
])('$name', ({ Component }) => {
    test('shows its slots on either side of its content, with their own props', async () => {
        const screen = await render(
            <Component
                data-testid='tag'
                slotLeft={<span title='Status'>1</span>}
                slotRight={<span>3</span>}
            >
                2
            </Component>
        )

        await expect.element(screen.getByTestId('tag')).toHaveTextContent('123')
        await expect.element(screen.getByTitle('Status')).toHaveTextContent('1')
    })

    test('puts its `className` over its own, and adds its `intent`', async () => {
        const screen = await render(
            <Component
                className='rounded-none'
                data-testid='tag'
                intent='error'
            >
                Failed
            </Component>
        )

        await expect.element(screen.getByTestId('tag')).toHaveClass('rounded-none', 'error')
        await expect.element(screen.getByTestId('tag')).not.toHaveClass('rounded-full')
    })
})

describe.each([
    { Component: TagButton, name: 'TagButton', role: 'button' },
    { Component: TagLink, name: 'TagLink', role: 'link' },
] as const)('$name', ({ Component, role }) => {
    test('calls `onPress` when pressed, unless disabled', async () => {
        const onPress = vi.fn()
        const screen = await render(<Component onPress={onPress}>Beta</Component>)
        const element = screen.getByRole(role, { name: 'Beta' })

        await userEvent.click(element)
        expect(onPress).toHaveBeenCalledOnce()

        await screen.rerender(
            <Component
                isDisabled
                onPress={onPress}
            >
                Beta
            </Component>
        )
        await userEvent.click(element, { force: true })
        expect(onPress).toHaveBeenCalledOnce()
    })

    test('gives its state to children and class names that are functions', async () => {
        const screen = await render(
            <Component
                className={({ isFocused }: { isFocused: boolean }) => (isFocused ? 'on' : 'off')}
            >
                {({ isFocused }: { isFocused: boolean }) => (isFocused ? 'Focused' : 'Not focused')}
            </Component>
        )
        const element = screen.getByRole(role)
        await expect.element(element).toHaveTextContent('Not focused')
        await expect.element(element).toHaveClass('off')

        await userEvent.tab()

        await expect.element(element).toHaveTextContent('Focused')
        await expect.element(element).toHaveClass('on')
    })
})

test('links to its `href`, as a `TagLink`', async () => {
    const screen = await render(<TagLink href='/beta'>Beta</TagLink>)

    await expect
        .element(screen.getByRole('link', { name: 'Beta' }))
        .toHaveAttribute('href', '/beta')
})

test('gives each kind of tag its ref', async () => {
    const tag = createRef<HTMLDivElement>()
    const button = createRef<HTMLButtonElement>()
    const link = createRef<HTMLAnchorElement>()

    await render(
        <>
            <Tag ref={tag}>Beta</Tag>
            <TagButton ref={button}>Beta</TagButton>
            <TagLink
                href='/beta'
                ref={link}
            >
                Beta
            </TagLink>
        </>
    )

    expect(tag.current?.tagName).toBe('DIV')
    expect(button.current?.tagName).toBe('BUTTON')
    expect(link.current?.tagName).toBe('A')
})
