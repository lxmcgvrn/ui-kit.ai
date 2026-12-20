import { expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Button } from '../button/button'
import { CheckboxButton, CheckboxField } from '../checkbox-field/checkbox-field'
import { FormResetOnSubmit } from '../form-reset-on-submit/form-reset-on-submit'
import { Form } from '../form/form'
import { Label } from '../label/label'
import { FormCheckboxGroup } from './form-checkbox-group'

it('submits form with `FormCheckboxGroup`', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form onSubmit={onSubmit}>
            <FormCheckboxGroup name='communication_preference'>
                <Label>Communication preference</Label>
                <CheckboxField value='account_updates'>
                    <CheckboxButton>Account updates</CheckboxButton>
                </CheckboxField>
                <CheckboxField value='newsletter'>
                    <CheckboxButton>Newsletter</CheckboxButton>
                </CheckboxField>
                <CheckboxField value='advertising'>
                    <CheckboxButton>Advertising</CheckboxButton>
                </CheckboxField>
            </FormCheckboxGroup>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    await userEvent.click(screen.getByText('Account updates'))
    await userEvent.click(screen.getByText('Newsletter'))

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect
        .poll(() => onSubmit)
        .toHaveBeenCalledWith(
            {
                communication_preference: ['account_updates', 'newsletter'],
            },
            expect.anything()
        )
})

it('`FormCheckboxGroup` clears when reset after submission', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form onSubmit={onSubmit}>
            <FormResetOnSubmit />
            <FormCheckboxGroup name='communication_preference'>
                <Label>Communication preference</Label>
                <CheckboxField value='account_updates'>
                    <CheckboxButton>Account updates</CheckboxButton>
                </CheckboxField>
                <CheckboxField value='newsletter'>
                    <CheckboxButton>Newsletter</CheckboxButton>
                </CheckboxField>
                <CheckboxField value='advertising'>
                    <CheckboxButton>Advertising</CheckboxButton>
                </CheckboxField>
            </FormCheckboxGroup>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const fieldA = screen.getByLabelText('Account updates')
    await userEvent.click(screen.getByText('Account updates'))
    const fieldB = screen.getByLabelText('Newsletter')
    await userEvent.click(screen.getByText('Newsletter'))

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect
        .poll(() => onSubmit)
        .toHaveBeenCalledWith(
            {
                communication_preference: ['account_updates', 'newsletter'],
            },
            expect.anything()
        )

    await expect.element(fieldA).not.toBeChecked()
    await expect.element(fieldB).not.toBeChecked()
})

it('handles `defaultValues` prop passed to `Form` correctly with `FormCheckboxGroup`', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form
            onSubmit={onSubmit}
            options={{
                defaultValues: {
                    communication_preference: ['account_updates', 'newsletter'],
                },
            }}
        >
            <FormCheckboxGroup name='communication_preference'>
                <Label>Communication preference</Label>
                <CheckboxField value='account_updates'>
                    <CheckboxButton>Account updates</CheckboxButton>
                </CheckboxField>
                <CheckboxField value='newsletter'>
                    <CheckboxButton>Newsletter</CheckboxButton>
                </CheckboxField>
                <CheckboxField value='advertising'>
                    <CheckboxButton>Advertising</CheckboxButton>
                </CheckboxField>
            </FormCheckboxGroup>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const fieldA = screen.getByLabelText('Account updates')
    const fieldB = screen.getByLabelText('Newsletter')

    await expect.element(fieldA).toBeChecked()
    await expect.element(fieldB).toBeChecked()

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect
        .poll(() => onSubmit)
        .toHaveBeenCalledWith(
            {
                communication_preference: ['account_updates', 'newsletter'],
            },
            expect.anything()
        )
})

it('handles `values` prop passed to `Form` correctly with `FormCheckboxGroup`', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form
            onSubmit={onSubmit}
            options={{
                values: {
                    communication_preference: ['account_updates', 'newsletter'],
                },
            }}
        >
            <FormCheckboxGroup name='communication_preference'>
                <Label>Communication preference</Label>
                <CheckboxField value='account_updates'>
                    <CheckboxButton>Account updates</CheckboxButton>
                </CheckboxField>
                <CheckboxField value='newsletter'>
                    <CheckboxButton>Newsletter</CheckboxButton>
                </CheckboxField>
                <CheckboxField value='advertising'>
                    <CheckboxButton>Advertising</CheckboxButton>
                </CheckboxField>
            </FormCheckboxGroup>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const fieldA = screen.getByLabelText('Account updates')
    const fieldB = screen.getByLabelText('Newsletter')

    await expect.element(fieldA).toBeChecked()
    await expect.element(fieldB).toBeChecked()

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect
        .poll(() => onSubmit)
        .toHaveBeenCalledWith(
            {
                communication_preference: ['account_updates', 'newsletter'],
            },
            expect.anything()
        )
})

it('handles `defaultValue` prop passed to `FormCheckboxGroup`', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form onSubmit={onSubmit}>
            <FormCheckboxGroup
                defaultValue={['account_updates', 'newsletter']}
                name='communication_preference'
            >
                <Label>Communication preference</Label>
                <CheckboxField value='account_updates'>
                    <CheckboxButton>Account updates</CheckboxButton>
                </CheckboxField>
                <CheckboxField value='newsletter'>
                    <CheckboxButton>Newsletter</CheckboxButton>
                </CheckboxField>
                <CheckboxField value='advertising'>
                    <CheckboxButton>Advertising</CheckboxButton>
                </CheckboxField>
            </FormCheckboxGroup>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const fieldA = screen.getByLabelText('Account updates')
    const fieldB = screen.getByLabelText('Newsletter')

    await expect.element(fieldA).toBeChecked()
    await expect.element(fieldB).toBeChecked()

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect
        .poll(() => onSubmit)
        .toHaveBeenCalledWith(
            {
                communication_preference: ['account_updates', 'newsletter'],
            },
            expect.anything()
        )
})
