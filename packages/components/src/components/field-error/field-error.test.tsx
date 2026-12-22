import { createRef } from 'react'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { Input } from '../input/input'
import { TextField } from '../text-field/text-field'
import { FieldError } from './field-error'

test('describes its field, but only while the field is invalid', async () => {
    const field = (isInvalid: boolean) => (
        <TextField
            aria-label='Name'
            isInvalid={isInvalid}
        >
            <Input />
            <FieldError>Enter a name</FieldError>
        </TextField>
    )
    const screen = await render(field(true))
    const input = screen.getByRole('textbox')
    await expect.element(input).toHaveAccessibleDescription('Enter a name')

    await screen.rerender(field(false))

    await expect.element(screen.getByText('Enter a name')).not.toBeInTheDocument()
    await expect.element(input).toHaveAccessibleDescription('')
})

test("shows its field's own errors when it has no children", async () => {
    const screen = await render(
        <TextField
            aria-label='Name'
            validate={() => 'Too short'}
            validationBehavior='aria'
        >
            <Input />
            <FieldError />
        </TextField>
    )

    await expect.element(screen.getByRole('textbox')).toHaveAccessibleDescription('Too short')
})

test('gives its render props to `className` and `children`', async () => {
    const screen = await render(
        <TextField
            aria-label='Name'
            validate={() => ['Too short', 'Taken']}
            validationBehavior='aria'
        >
            <FieldError className={({ isInvalid }) => (isInvalid ? 'on' : 'off')}>
                {({ validationErrors }) => validationErrors.join(' and ')}
            </FieldError>
        </TextField>
    )

    await expect.element(screen.getByText('Too short and Taken')).toHaveClass('on')
})

test('allows overriding its styles with `className`', async () => {
    const screen = await render(
        <TextField
            aria-label='Name'
            isInvalid
        >
            <FieldError>Enter a name</FieldError>
        </TextField>
    )
    const error = screen.getByText('Enter a name')
    await expect.element(error).toHaveClass('mt-1')

    await screen.rerender(
        <TextField
            aria-label='Name'
            isInvalid
        >
            <FieldError className='mt-2'>Enter a name</FieldError>
        </TextField>
    )

    await expect.element(error).toHaveClass('mt-2')
    await expect.element(error).not.toHaveClass('mt-1')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLSpanElement>()

    const screen = await render(
        <TextField
            aria-label='Name'
            isInvalid
        >
            <FieldError ref={ref}>Enter a name</FieldError>
        </TextField>
    )

    expect(ref.current).toBe(screen.getByText('Enter a name').element())
})
