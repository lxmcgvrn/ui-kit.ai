import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Link } from './link'

test('links to its `href`', async () => {
    const screen = await render(<Link href='/docs'>Docs</Link>)

    await expect
        .element(screen.getByRole('link', { name: 'Docs' }))
        .toHaveAttribute('href', '/docs')
})

test('calls `onPress` when pressed, unless disabled', async () => {
    const onPress = vi.fn()
    const screen = await render(<Link onPress={onPress}>Docs</Link>)
    const link = screen.getByRole('link')

    await userEvent.click(link)
    expect(onPress).toHaveBeenCalledOnce()

    await screen.rerender(
        <Link
            isDisabled
            onPress={onPress}
        >
            Docs
        </Link>
    )
    await userEvent.click(link, { force: true })
    expect(onPress).toHaveBeenCalledOnce()
})

test('gives its state to children and class names that are functions', async () => {
    const screen = await render(
        <Link
            className={({ isFocused }) => (isFocused ? 'on' : 'off')}
            href='/docs'
        >
            {({ isFocused }) => (isFocused ? 'Focused' : 'Not focused')}
        </Link>
    )
    const link = screen.getByRole('link')
    await expect.element(link).toHaveTextContent('Not focused')
    await expect.element(link).toHaveClass('off')

    await userEvent.tab()

    await expect.element(link).toHaveTextContent('Focused')
    await expect.element(link).toHaveClass('on')
})

test('puts its `className` over its own', async () => {
    const screen = await render(
        <Link
            className='rounded-lg'
            href='/docs'
        >
            Docs
        </Link>
    )

    await expect.element(screen.getByRole('link')).toHaveClass('rounded-lg')
    await expect.element(screen.getByRole('link')).not.toHaveClass('rounded-sm')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLAnchorElement>()

    await render(
        <Link
            href='/docs'
            ref={ref}
        >
            Docs
        </Link>
    )

    expect(ref.current?.tagName).toBe('A')
})
