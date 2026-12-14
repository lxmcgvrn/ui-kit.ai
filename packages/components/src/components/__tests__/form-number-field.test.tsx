import type { Resolver } from 'react-hook-form'

import { render } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'

import { Button } from '../button'
import { Form } from '../form'
import { FormNumberField } from '../form-number-field'
import { Input } from '../input'
import { Label } from '../label'

const requireAmount: Resolver<{ amount: null | number }> = (values) =>
    typeof values.amount === 'number'
        ? { errors: {}, values }
        : { errors: { amount: { message: 'Enter an amount', type: 'required' } }, values: {} }

it('submits form with `FormNumberField`', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockImplementation(() => null)

    const { getByLabelText, getByText } = render(
        <Form onSubmit={onSubmit}>
            <FormNumberField
                formatOptions={{ currency: 'EUR', style: 'currency' }}
                name='amount'
            >
                <Label>Amount</Label>
                <Input />
            </FormNumberField>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const field = getByLabelText('Amount')
    await user.type(field, '12.5')
    await user.click(getByText('Submit'))

    expect(field).toHaveValue('€12.50')
    expect(onSubmit).toHaveBeenCalledWith({ amount: 12.5 }, expect.anything())
})

it('submits `null` once `FormNumberField` is cleared', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockImplementation(() => null)

    const { getByLabelText, getByText } = render(
        <Form
            onSubmit={onSubmit}
            options={{ defaultValues: { amount: 7 } }}
        >
            <FormNumberField name='amount'>
                <Label>Amount</Label>
                <Input />
            </FormNumberField>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const field = getByLabelText('Amount')
    expect(field).toHaveValue('7')

    await user.clear(field)
    await user.click(getByText('Submit'))

    expect(onSubmit).toHaveBeenCalledWith({ amount: null }, expect.anything())
})

it('shows the validation error from the form resolver', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()

    const { getByLabelText, getByText } = render(
        <Form
            onSubmit={onSubmit}
            options={{ resolver: requireAmount }}
        >
            <FormNumberField name='amount'>
                <Label>Amount</Label>
                <Input />
            </FormNumberField>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    await user.click(getByText('Submit'))

    expect(onSubmit).not.toHaveBeenCalled()
    expect(getByText('Enter an amount')).toBeInTheDocument()
    expect(getByLabelText('Amount')).toHaveAttribute('aria-invalid', 'true')
})

it('throws without a `name`', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})

    expect(() =>
        render(
            <Form onSubmit={vi.fn()}>
                <FormNumberField>
                    <Label>Amount</Label>
                    <Input />
                </FormNumberField>
            </Form>
        )
    ).toThrow('FormNumberField requires a name prop')

    consoleError.mockRestore()
})
