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
})

test('hides its icon from screen readers', async () => {
    const screen = await render(
        <EmptyState
            icon={<svg />}
            title='No results'
        />
    )

    await expect
        .element(screen.getByRole('img', { includeHidden: true }))
        .toHaveAttribute('aria-hidden', 'true')
})

test('allows overriding its styles with `className`', async () => {
    const screen = await render(<EmptyState title='No results' />)
    const emptyState = screen.container.firstElementChild
    expect(emptyState).toHaveClass('p-6')

    await screen.rerender(
        <EmptyState
            className='p-2'
            title='No results'
        />
    )

    expect(emptyState).toHaveClass('p-2')
    expect(emptyState).not.toHaveClass('p-6')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLDivElement>()

    const screen = await render(
        <EmptyState
            ref={ref}
            title='No results'
        />
    )

    expect(ref.current).toBe(screen.container.firstElementChild)
})
