import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { FieldButton } from './field-button'

test('calls `onPress` when pressed, unless disabled', async () => {
    const onPress = vi.fn()
    const screen = await render(<FieldButton onPress={onPress}>Clear</FieldButton>)
    const button = screen.getByRole('button', { name: 'Clear' })

    await userEvent.click(button)
    expect(onPress).toHaveBeenCalledOnce()

    await screen.rerender(
        <FieldButton
            isDisabled
            onPress={onPress}
        >
            Clear
        </FieldButton>
    )
    await userEvent.click(button, { force: true })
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

test('gives its state to a `className` that is a function', async () => {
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

test('puts its `className` over its own', async () => {
    const screen = await render(<FieldButton className='px-2'>Clear</FieldButton>)

    await expect.element(screen.getByRole('button')).toHaveClass('px-2')
    await expect.element(screen.getByRole('button')).not.toHaveClass('px-1')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLButtonElement>()

    await render(<FieldButton ref={ref}>Clear</FieldButton>)

    expect(ref.current?.tagName).toBe('BUTTON')
})
