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

    await userEvent.fill(input, '00f')
    await userEvent.tab()

    await expect.element(input).toHaveValue('#0000FF')
    expect(onChange.mock.calls.map(([color]) => hex(color))).toEqual(['#0000FF'])
})

test('goes back to its last color when what is typed is not one', async () => {
    const screen = await render(
        <ColorField
            aria-label='Color'
            defaultValue='#f00'
        />
    )
    const input = screen.getByRole('textbox')

    await userEvent.fill(input, '12')
    await userEvent.tab()

    await expect.element(input).toHaveValue('#FF0000')
})

test('edits one `channel` of its color', async () => {
    const onChange = vi.fn<(color: null | RACColor) => void>()
    const screen = await render(
        <ColorField
            aria-label='Red'
            channel='red'
            colorSpace='rgb'
            defaultValue='#f00'
            onChange={onChange}
        />
    )
    const input = screen.getByRole('textbox', { name: 'Red' })
    await expect.element(input).toHaveValue('255')

    await userEvent.fill(input, '0')
    await userEvent.tab()

    expect(hex(onChange.mock.lastCall?.[0] ?? null)).toBe('#000000')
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

test("can't be typed in when disabled", async () => {
    const screen = await render(
        <ColorField
            aria-label='Color'
            isDisabled
        />
    )

    await expect.element(screen.getByRole('textbox')).toBeDisabled()
})

test('is described by its description and its error', async () => {
    const screen = await render(
        <ColorField isInvalid>
            <Label>Color</Label>
            <Input />
            <Description>As a hex value</Description>
            <FieldError>Pick a color</FieldError>
        </ColorField>
    )
    const input = screen.getByRole('textbox', { exact: true, name: 'Color' })

    await expect.element(input).toBeInvalid()
    await expect.element(input).toHaveAccessibleDescription('As a hex value Pick a color')
})

test('gives its state to children and class names that are functions', async () => {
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

test('puts its `className` over its own', async () => {
    const screen = await render(
        <ColorField
            aria-label='Color'
            className='w-32'
            data-testid='field'
        />
    )

    await expect.element(screen.getByTestId('field')).toHaveClass('w-32')
    await expect.element(screen.getByTestId('field')).not.toHaveClass('w-full')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLDivElement>()

    await render(
        <ColorField
            aria-label='Color'
            ref={ref}
        />
    )

    expect(ref.current?.tagName).toBe('DIV')
})

test('focuses its control when its label is clicked', async () => {
    const screen = await render(
        <ColorField>
            <Label>Name</Label>
            <Input />
        </ColorField>
    )

    await screen.getByText('Name', { exact: true }).click()

    await expect.element(screen.getByRole('textbox', { name: 'Name' })).toHaveFocus()
})
