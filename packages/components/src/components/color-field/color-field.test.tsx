import type { Color as RACColor } from 'react-aria-components'

import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Description } from '../description/description'
import { FieldError } from '../field-error/field-error'
import { Input } from '../input/input'
import { Label } from '../label/label'
import { ColorField } from './color-field'

const hex = (color: null | RACColor) => color?.toString('hex')

test('has an input of its own when it has no children', async () => {
    const screen = await render(
        <ColorField
            aria-label='Color'
            defaultValue='#f00'
        />
    )

    await expect.element(screen.getByRole('textbox', { name: 'Color' })).toHaveValue('#FF0000')
})

test('changes to the color typed, once its input loses focus', async () => {
    const onChange = vi.fn<(color: null | RACColor) => void>()
    const screen = await render(
        <ColorField
            aria-label='Color'
            defaultValue='#f00'
            onChange={onChange}
        />
    )
    const input = screen.getByRole('textbox')

    await input.fill('00f')
    await userEvent.tab()

    await expect.element(input).toHaveValue('#0000FF')
    expect(onChange.mock.calls.map(([color]) => hex(color))).toEqual(['#0000FF'])
})

test('shows a new `value`', async () => {
    const screen = await render(
        <ColorField
            aria-label='Color'
            value='#f00'
        />
    )

    await screen.rerender(
        <ColorField
            aria-label='Color'
            value='#00f'
        />
    )

    await expect.element(screen.getByRole('textbox')).toHaveValue('#0000FF')
})

test.each([{ isDisabled: true }, { isReadOnly: true }])(
    "can't be typed in with %o",
    async (props) => {
        const screen = await render(
            <ColorField
                {...props}
                aria-label='Color'
                defaultValue='#f00'
            />
        )

        await userEvent.tab()
        await userEvent.keyboard('0')

        await expect.element(screen.getByRole('textbox')).toHaveValue('#FF0000')
    }
)

test('is described by its description and its error', async () => {
    const screen = await render(
        <ColorField isInvalid>
            <Label>Color</Label>
            <Input />
            <Description>As a hex value</Description>
            <FieldError>Pick a color</FieldError>
        </ColorField>
    )
    const input = screen.getByRole('textbox', { name: 'Color' })

    await expect.element(input).toBeInvalid()
    await expect.element(input).toHaveAccessibleDescription('As a hex value Pick a color')
})

test('gives its render props to `className` and `children`', async () => {
    const screen = await render(
        <ColorField
            aria-label='Color'
            className={({ isDisabled }) => (isDisabled ? 'on' : 'off')}
            data-testid='field'
            isDisabled
        >
            {({ isDisabled }) => (isDisabled ? 'Disabled' : 'Enabled')}
        </ColorField>
    )

    await expect.element(screen.getByTestId('field')).toHaveTextContent('Disabled')
    await expect.element(screen.getByTestId('field')).toHaveClass('on')
})

test('allows overriding its styles with `className`', async () => {
    const screen = await render(
        <ColorField
            aria-label='Color'
            data-testid='field'
        />
    )
    const field = screen.getByTestId('field')
    await expect.element(field).toHaveClass('w-full')

    await screen.rerender(
        <ColorField
            aria-label='Color'
            className='w-32'
            data-testid='field'
        />
    )

    await expect.element(field).toHaveClass('w-32')
    await expect.element(field).not.toHaveClass('w-full')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLDivElement>()

    const screen = await render(
        <ColorField
            aria-label='Color'
            data-testid='field'
            ref={ref}
        />
    )

    expect(ref.current).toBe(screen.getByTestId('field').element())
})

test('focuses its control when its label is clicked', async () => {
    const screen = await render(
        <ColorField>
            <Label>Name</Label>
            <Input />
        </ColorField>
    )

    await screen.getByText('Name').click()

    await expect.element(screen.getByRole('textbox', { name: 'Name' })).toHaveFocus()
})
