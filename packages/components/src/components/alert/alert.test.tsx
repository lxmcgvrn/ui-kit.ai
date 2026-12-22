import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'

import { Button } from '../button/button'
import { Alert } from './alert'

test('announces its text, but not its actions', async () => {
    const screen = await render(
        <Alert
            actions={[<Button key='undo'>Undo</Button>]}
            text='Saved'
        />
    )

    await expect.element(screen.getByRole('alert')).toHaveTextContent('Saved')
})

test('shows its actions, which can be pressed', async () => {
    const onPress = vi.fn()
    const screen = await render(
        <Alert
            actions={[
                <Button
                    key='undo'
                    onPress={onPress}
                >
                    Undo
                </Button>,
                <Button key='close'>Close</Button>,
            ]}
            text='Saved'
        />
    )
    await expect.element(screen.getByRole('button', { name: 'Close' })).toBeVisible()

    await screen.getByRole('button', { name: 'Undo' }).click()

    expect(onPress).toHaveBeenCalledOnce()
})

test('takes actions without a `key`', async () => {
    const consoleError = vi.spyOn(console, 'error')
    const undo = <Button>Undo</Button>
    const close = <Button>Close</Button>

    await render(
        <Alert
            actions={[undo, close]}
            text='Saved'
        />
    )

    expect(consoleError).not.toHaveBeenCalled()
})

test('hides its icon from screen readers', async () => {
    const screen = await render(
        <Alert
            icon={<svg />}
            text='Saved'
        />
    )

    await expect
        .element(screen.getByRole('img', { includeHidden: true }))
        .toHaveAttribute('aria-hidden', 'true')
})

test('allows overriding its styles with `className`, and adds its `intent`', async () => {
    const screen = await render(
        <Alert
            data-testid='alert'
            intent='success'
            text='Saved'
        />
    )
    const alert = screen.getByTestId('alert')
    await expect.element(alert).toHaveClass('w-full')

    await screen.rerender(
        <Alert
            className='w-64'
            data-testid='alert'
            intent='success'
            text='Saved'
        />
    )

    await expect.element(alert).toHaveClass('w-64')
    await expect.element(alert).not.toHaveClass('w-full')
    await expect.element(alert).toHaveClass('success')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLDivElement>()

    const screen = await render(
        <Alert
            data-testid='alert'
            ref={ref}
            text='Saved'
        />
    )

    expect(ref.current).toBe(screen.getByTestId('alert').element())
})
