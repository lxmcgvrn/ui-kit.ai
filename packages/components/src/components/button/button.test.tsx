import { createRef } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Button, LinkButton } from './button'

describe.each([
    { Component: Button, name: 'Button', role: 'button' },
    { Component: LinkButton, name: 'LinkButton', role: 'link' },
] as const)('$name', ({ Component, role }) => {
    test('calls `onPress` when pressed, unless disabled', async () => {
        const onPress = vi.fn()
        const screen = await render(<Component onPress={onPress}>Save</Component>)
        const element = screen.getByRole(role, { name: 'Save' })

        await element.click()
        expect(onPress).toHaveBeenCalledOnce()

        await screen.rerender(
            <Component
                isDisabled
                onPress={onPress}
            >
                Save
            </Component>
        )
        await element.click({ force: true })
        expect(onPress).toHaveBeenCalledOnce()
    })

    test('shows its slots on either side of its content, with their own props', async () => {
        const screen = await render(
            <Component
                slotLeft={
                    <span
                        className='size-4'
                        title='Back'
                    >
                        1
                    </span>
                }
                slotRight={<span>3</span>}
            >
                2
            </Component>
        )

        await expect.element(screen.getByRole(role)).toHaveTextContent('123')
        await expect.element(screen.getByTitle('Back')).toHaveClass('size-4')
    })

    test('gives its render props to `className` and `children`', async () => {
        const screen = await render(
            <Component
                className={({ isFocused }: { isFocused: boolean }) => (isFocused ? 'on' : 'off')}
                slotRight={<span>!</span>}
            >
                {({ isFocused }: { isFocused: boolean }) => (isFocused ? 'Focused' : 'Not focused')}
            </Component>
        )
        const element = screen.getByRole(role)
        await expect.element(element).toHaveTextContent('Not focused!')
        await expect.element(element).toHaveClass('off')

        await userEvent.tab()

        await expect.element(element).toHaveTextContent('Focused!')
        await expect.element(element).toHaveClass('on')
    })

    test('allows overriding its styles with `className`, and adds its `intent`', async () => {
        const screen = await render(<Component intent='error'>Delete</Component>)
        const element = screen.getByRole(role)
        await expect.element(element).toHaveClass('px-4')

        await screen.rerender(
            <Component
                className='px-8'
                intent='error'
            >
                Delete
            </Component>
        )

        await expect.element(element).toHaveClass('px-8')
        await expect.element(element).not.toHaveClass('px-4')
        await expect.element(element).toHaveClass('error')
    })
})

describe('Button', () => {
    test('keeps its name while pending', async () => {
        const screen = await render(<Button isPending>Save</Button>)

        await expect.element(screen.getByRole('button')).toHaveAccessibleName('Save')
    })

    test('ignores presses while pending, and keeps its focus', async () => {
        const onPress = vi.fn()
        const screen = await render(<Button onPress={onPress}>Save</Button>)
        const button = screen.getByRole('button')
        await button.click()

        await screen.rerender(
            <Button
                isPending
                onPress={onPress}
            >
                Save
            </Button>
        )
        await button.click({ force: true })
        await userEvent.keyboard('{Enter}')

        expect(onPress).toHaveBeenCalledOnce()
        await expect.element(button).toHaveFocus()
    })

    test('tells children that are a function when it is pending', async () => {
        const children = ({ isPending }: { isPending: boolean }) => (isPending ? 'Saving' : 'Save')
        const screen = await render(<Button>{children}</Button>)
        await expect.element(screen.getByRole('button', { name: 'Save' })).toBeVisible()

        await screen.rerender(<Button isPending>{children}</Button>)

        await expect.element(screen.getByRole('button', { name: 'Saving' })).toBeVisible()
    })

    test('submits its form', async () => {
        const onSubmit = vi.fn((event: React.SubmitEvent) => {
            event.preventDefault()
        })
        const screen = await render(
            <form onSubmit={onSubmit}>
                <Button>Cancel</Button>
                <Button type='submit'>Save</Button>
            </form>
        )

        await screen.getByRole('button', { name: 'Cancel' }).click()
        expect(onSubmit).not.toHaveBeenCalled()

        await screen.getByRole('button', { name: 'Save' }).click()
        expect(onSubmit).toHaveBeenCalledOnce()
    })

    test('gives its ref to its root element', async () => {
        const ref = createRef<HTMLButtonElement>()
        const screen = await render(<Button ref={ref}>Save</Button>)

        expect(ref.current).toBe(screen.getByRole('button').element())
    })
})

describe('LinkButton', () => {
    test('links to its `href`', async () => {
        const screen = await render(<LinkButton href='/docs'>Docs</LinkButton>)

        await expect
            .element(screen.getByRole('link', { name: 'Docs' }))
            .toHaveAttribute('href', '/docs')
    })

    test('gives its ref to its root element', async () => {
        const ref = createRef<HTMLAnchorElement>()
        const screen = await render(
            <LinkButton
                href='/docs'
                ref={ref}
            >
                Docs
            </LinkButton>
        )

        expect(ref.current).toBe(screen.getByRole('link').element())
    })
})
