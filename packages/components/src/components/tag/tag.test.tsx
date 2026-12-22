import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Tag } from './tag'
import { TagButton } from './tag-button'
import { TagLink } from './tag-link'

const tags = [
    { name: 'Tag', Part: Tag },
    { name: 'TagButton', Part: TagButton },
    { name: 'TagLink', Part: TagLink },
]

const pressableTags = [
    { name: 'TagButton', Part: TagButton, role: 'button' },
    { name: 'TagLink', Part: TagLink, role: 'link' },
] as const

test.each(tags)(
    "shows a $name's slots on either side of its content, with their own props",
    async ({ Part }) => {
        const screen = await render(
            <Part
                data-testid='tag'
                slotLeft={<span title='Status'>1</span>}
                slotRight={<span>3</span>}
            >
                2
            </Part>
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
    async ({ Part, role }) => {
        const onPress = vi.fn()
        const screen = await render(<Part onPress={onPress}>Beta</Part>)
        const tag = screen.getByRole(role, { name: 'Beta' })

        await tag.click()
        expect(onPress).toHaveBeenCalledOnce()

        await screen.rerender(
            <Part
                isDisabled
                onPress={onPress}
            >
                Beta
            </Part>
        )
        await tag.click({ force: true })
        expect(onPress).toHaveBeenCalledOnce()
    }
)

test.each(pressableTags)(
    "gives a $name's render props to `className` and `children`",
    async ({ Part, role }) => {
        const screen = await render(
            <Part className={({ isFocused }: { isFocused: boolean }) => (isFocused ? 'on' : 'off')}>
                {({ isFocused }: { isFocused: boolean }) => (isFocused ? 'Focused' : 'Not focused')}
            </Part>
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
    async ({ Part }) => {
        const screen = await render(
            <Part
                data-testid='tag'
                intent='error'
            >
                Failed
            </Part>
        )
        const tag = screen.getByTestId('tag')
        await expect.element(tag).toHaveClass('rounded-full')

        await screen.rerender(
            <Part
                className='rounded-none'
                data-testid='tag'
                intent='error'
            >
                Failed
            </Part>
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
