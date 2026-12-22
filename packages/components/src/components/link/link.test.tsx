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

    await link.click()
    expect(onPress).toHaveBeenCalledOnce()

    await screen.rerender(
        <Link
            isDisabled
            onPress={onPress}
        >
            Docs
        </Link>
    )
    await link.click({ force: true })
    expect(onPress).toHaveBeenCalledOnce()
})

test('gives its render props to `className` and `children`', async () => {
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

test('allows overriding its styles with `className`', async () => {
    const screen = await render(<Link href='/docs'>Docs</Link>)
    const link = screen.getByRole('link')
    await expect.element(link).toHaveClass('rounded-sm')

    await screen.rerender(
        <Link
            className='rounded-lg'
            href='/docs'
        >
            Docs
        </Link>
    )

    await expect.element(link).toHaveClass('rounded-lg')
    await expect.element(link).not.toHaveClass('rounded-sm')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLAnchorElement>()

    const screen = await render(
        <Link
            href='/docs'
            ref={ref}
        >
            Docs
        </Link>
    )

    expect(ref.current).toBe(screen.getByRole('link').element())
})
