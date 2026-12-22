import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { FieldButton } from './field-button'

test('calls `onPress` when pressed, unless disabled', async () => {
    const onPress = vi.fn()
    const screen = await render(<FieldButton onPress={onPress}>Clear</FieldButton>)
    const button = screen.getByRole('button', { name: 'Clear' })

    await button.click()
    expect(onPress).toHaveBeenCalledOnce()

    await screen.rerender(
        <FieldButton
            isDisabled
            onPress={onPress}
        >
            Clear
        </FieldButton>
    )
    await button.click({ force: true })
    expect(onPress).toHaveBeenCalledOnce()
})

test('is skipped by the Tab key', async () => {
    const screen = await render(
        <>
            <FieldButton>Clear</FieldButton>
            <button type='button'>Next</button>
        </>
    )

    await userEvent.tab()

    await expect.element(screen.getByRole('button', { name: 'Next' })).toHaveFocus()
})

test('gives its render props to `className`', async () => {
    const screen = await render(
        <FieldButton
            className={({ isDisabled }) => (isDisabled ? 'on' : 'off')}
            isDisabled
        >
            Clear
        </FieldButton>
    )

    await expect.element(screen.getByRole('button')).toHaveClass('on')
})

test('allows overriding its styles with `className`', async () => {
    const screen = await render(<FieldButton>Clear</FieldButton>)
    const button = screen.getByRole('button')
    await expect.element(button).toHaveClass('px-1')

    await screen.rerender(<FieldButton className='px-2'>Clear</FieldButton>)

    await expect.element(button).toHaveClass('px-2')
    await expect.element(button).not.toHaveClass('px-1')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLButtonElement>()

    const screen = await render(<FieldButton ref={ref}>Clear</FieldButton>)

    expect(ref.current).toBe(screen.getByRole('button').element())
})
