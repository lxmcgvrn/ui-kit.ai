import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Tag } from './tag'
import { TagButton } from './tag-button'
import { TagLink } from './tag-link'

const tags = [
    { Component: Tag, name: 'Tag' },
    { Component: TagButton, name: 'TagButton' },
    { Component: TagLink, name: 'TagLink' },
]

const pressableTags = [
    { Component: TagButton, name: 'TagButton', role: 'button' },
    { Component: TagLink, name: 'TagLink', role: 'link' },
] as const

test.each(tags)(
    "shows a $name's slots on either side of its content, with their own props",
    async ({ Component }) => {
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
    }
)

test('links to its `href`, as a `TagLink`', async () => {
    const screen = await render(<TagLink href='/beta'>Beta</TagLink>)

    await expect
        .element(screen.getByRole('link', { name: 'Beta' }))
        .toHaveAttribute('href', '/beta')
})

test.each(pressableTags)(
    "calls a $name's `onPress` when pressed, unless disabled",
    async ({ Component, role }) => {
        const onPress = vi.fn()
        const screen = await render(<Component onPress={onPress}>Beta</Component>)
        const tag = screen.getByRole(role, { name: 'Beta' })

        await tag.click()
        expect(onPress).toHaveBeenCalledOnce()

        await screen.rerender(
            <Component
                isDisabled
                onPress={onPress}
            >
                Beta
            </Component>
        )
        await tag.click({ force: true })
        expect(onPress).toHaveBeenCalledOnce()
    }
)

test.each(pressableTags)(
    "gives a $name's render props to `className` and `children`",
    async ({ Component, role }) => {
        const screen = await render(
            <Component
                className={({ isFocused }: { isFocused: boolean }) => (isFocused ? 'on' : 'off')}
            >
                {({ isFocused }: { isFocused: boolean }) => (isFocused ? 'Focused' : 'Not focused')}
            </Component>
        )
        const tag = screen.getByRole(role)
        await expect.element(tag).toHaveTextContent('Not focused')
        await expect.element(tag).toHaveClass('off')

        await userEvent.tab()

        await expect.element(tag).toHaveTextContent('Focused')
        await expect.element(tag).toHaveClass('on')
    }
)

test.each(tags)(
    "allows overriding a $name's styles with `className`, and adds its `intent`",
    async ({ Component }) => {
        const screen = await render(
            <Component
                data-testid='tag'
                intent='error'
            >
                Failed
            </Component>
        )
        const tag = screen.getByTestId('tag')
        await expect.element(tag).toHaveClass('rounded-full')

        await screen.rerender(
            <Component
                className='rounded-none'
                data-testid='tag'
                intent='error'
            >
                Failed
            </Component>
        )

        await expect.element(tag).toHaveClass('rounded-none')
        await expect.element(tag).not.toHaveClass('rounded-full')
        await expect.element(tag).toHaveClass('error')
    }
)

test('gives refs to each kind of tag', async () => {
    const tag = createRef<HTMLDivElement>()
    const button = createRef<HTMLButtonElement>()
    const link = createRef<HTMLAnchorElement>()

    const screen = await render(
        <>
            <Tag
                data-testid='tag'
                ref={tag}
            >
                Beta
            </Tag>
            <TagButton ref={button}>Beta</TagButton>
            <TagLink
                href='/beta'
                ref={link}
            >
                Beta
            </TagLink>
        </>
    )

    expect(tag.current).toBe(screen.getByTestId('tag').element())
    expect(button.current).toBe(screen.getByRole('button').element())
    expect(link.current).toBe(screen.getByRole('link').element())
})
