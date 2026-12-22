import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'

import { Button } from '../button/button'
import { EmptyState } from './empty-state'

test('has a title that is a level 2 heading, and a body', async () => {
    const screen = await render(
        <EmptyState
            body='Try another search.'
            title='No results'
        />
    )

    await expect
        .element(screen.getByRole('heading', { level: 2, name: 'No results' }))
        .toBeVisible()
    await expect.element(screen.getByText('Try another search.')).toBeVisible()
})

test('shows its actions, which can be pressed', async () => {
    const onPress = vi.fn()
    const screen = await render(
        <EmptyState
            actions={[
                <Button
                    key='clear'
                    onPress={onPress}
                >
                    Clear
                </Button>,
                <Button key='back'>Back</Button>,
            ]}
            title='No results'
        />
    )
    await expect.element(screen.getByRole('button', { name: 'Back' })).toBeVisible()

    await screen.getByRole('button', { name: 'Clear' }).click()

    expect(onPress).toHaveBeenCalledOnce()
})

test('hides its icon from screen readers', async () => {
    const screen = await render(
        <EmptyState
            icon={<svg data-testid='icon' />}
            title='No results'
        />
    )

    await expect.element(screen.getByTestId('icon')).toHaveAttribute('aria-hidden', 'true')
})

test('puts its `className` over its own', async () => {
    const screen = await render(
        <EmptyState
            className='p-2'
            title='No results'
        />
    )

    expect(screen.container.firstElementChild?.classList).toContain('p-2')
    expect(screen.container.firstElementChild?.classList).not.toContain('p-6')
})

test('takes actions without a `key`', async () => {
    const consoleError = vi.spyOn(console, 'error')
    const undo = <Button>Undo</Button>
    const close = <Button>Close</Button>

    await render(
        <EmptyState
            actions={[undo, close]}
            title='No results'
        />
    )

    expect(consoleError).not.toHaveBeenCalled()
    consoleError.mockRestore()
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLDivElement>()

    await render(
        <EmptyState
            ref={ref}
            title='No results'
        />
    )

    expect(ref.current?.tagName).toBe('DIV')
})
