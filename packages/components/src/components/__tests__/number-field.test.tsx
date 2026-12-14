import { render } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'

import { FieldGroup } from '../field-group'
import { Input } from '../input'
import { Label } from '../label'
import {
    NumberField,
    NumberFieldDecrementButton,
    NumberFieldIncrementButton,
} from '../number-field'

it('formats the typed value with `formatOptions` on blur', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    const { getByLabelText } = render(
        <NumberField
            formatOptions={{ currency: 'EUR', style: 'currency' }}
            onChange={onChange}
        >
            <Label>Amount</Label>
            <Input />
        </NumberField>
    )

    const field = getByLabelText('Amount')
    await user.type(field, '1234.5')
    await user.tab()

    expect(field).toHaveValue('€1,234.50')
    expect(onChange).toHaveBeenLastCalledWith(1234.5)
})

it('steps the value with `NumberFieldIncrementButton` and `NumberFieldDecrementButton`', async () => {
    const user = userEvent.setup()

    const { getByLabelText, getByRole } = render(
        <NumberField
            defaultValue={10}
            step={5}
        >
            <Label>Quantity</Label>
            <FieldGroup>
                <NumberFieldDecrementButton />
                <Input isBorderless />
                <NumberFieldIncrementButton />
            </FieldGroup>
        </NumberField>
    )

    const field = getByLabelText('Quantity', { selector: 'input' })

    await user.click(getByRole('button', { name: /increase/i }))
    expect(field).toHaveValue('15')

    await user.click(getByRole('button', { name: /decrease/i }))
    await user.click(getByRole('button', { name: /decrease/i }))
    expect(field).toHaveValue('5')
})

it('disables the steppers at `minValue`', () => {
    const { getByRole } = render(
        <NumberField
            defaultValue={0}
            minValue={0}
        >
            <Label>Quantity</Label>
            <FieldGroup>
                <NumberFieldDecrementButton />
                <Input isBorderless />
                <NumberFieldIncrementButton />
            </FieldGroup>
        </NumberField>
    )

    expect(getByRole('button', { name: /decrease/i })).toBeDisabled()
    expect(getByRole('button', { name: /increase/i })).toBeEnabled()
})
