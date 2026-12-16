import { expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Button } from '../button/button'
import { ComboBoxInput } from '../combo-box/combo-box'
import { FormResetOnSubmit } from '../form-reset-on-submit/form-reset-on-submit'
import { Form } from '../form/form'
import { Label } from '../label/label'
import { FormComboBox } from './form-combo-box'

it('submits form with `Form.ComboBox`', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form onSubmit={onSubmit}>
            <FormComboBox
                items={[{ id: 'abc123', textValue: 'abc123' }]}
                name='combobox'
            >
                <Label>ComboBox</Label>
                <ComboBoxInput />
            </FormComboBox>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const field = screen.getByRole('combobox', { name: 'ComboBox' })
    await userEvent.click(field)

    await expect.element(screen.getByRole('listbox')).toBeInTheDocument()

    const option = screen.getByRole('option').first()
    await expect.element(option).toBeInTheDocument()
    await userEvent.click(option)

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect
        .poll(() => onSubmit)
        .toHaveBeenCalledWith({ combobox: 'abc123' }, expect.anything())
})

it('`Form.ComboBox` clears when reset after submission', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form onSubmit={onSubmit}>
            <FormResetOnSubmit />
            <FormComboBox
                items={[{ id: 'abc123', textValue: 'abc123' }]}
                name='combobox'
            >
                <Label>ComboBox</Label>
                <ComboBoxInput />
            </FormComboBox>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const field = screen.getByRole('combobox', { name: 'ComboBox' })
    await userEvent.click(field)

    await expect.element(screen.getByRole('listbox')).toBeInTheDocument()

    const option = screen.getByRole('option').first()
    await expect.element(option).toBeInTheDocument()
    await userEvent.click(option)

    await expect.element(field).toHaveValue('abc123')

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect
        .poll(() => onSubmit)
        .toHaveBeenCalledWith({ combobox: 'abc123' }, expect.anything())

    await expect.element(field).not.toHaveValue('abc123')
})

it('handles `defaultValues` prop passed to `Form` correctly with `Form.ComboBox`', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form
            onSubmit={onSubmit}
            options={{
                defaultValues: {
                    combobox: 'abc123',
                },
            }}
        >
            <FormComboBox
                items={[{ id: 'abc123', textValue: 'abc123' }]}
                name='combobox'
            >
                <Label>ComboBox</Label>
                <ComboBoxInput />
            </FormComboBox>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const field = screen.getByRole('combobox', { name: 'ComboBox' })
    await expect.element(field).toHaveValue('abc123')

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect
        .poll(() => onSubmit)
        .toHaveBeenCalledWith({ combobox: 'abc123' }, expect.anything())
})

it('handles `selectedKey` prop passed to `Form.ComboBox`', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form onSubmit={onSubmit}>
            <FormComboBox
                items={[{ id: 'abc123', textValue: 'abc123' }]}
                name='combobox'
                selectedKey='abc123'
            >
                <Label>ComboBox</Label>
                <ComboBoxInput />
            </FormComboBox>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const field = screen.getByRole('combobox', { name: 'ComboBox' })
    await expect.element(field).toHaveValue('abc123')

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect
        .poll(() => onSubmit)
        .toHaveBeenCalledWith({ combobox: 'abc123' }, expect.anything())
})

it('handles `defaultSelectedKey` prop passed to `Form.ComboBox`', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form onSubmit={onSubmit}>
            <FormComboBox
                defaultSelectedKey='abc123'
                items={[{ id: 'abc123', textValue: 'abc123' }]}
                name='combobox'
            >
                <Label>ComboBox</Label>
                <ComboBoxInput />
            </FormComboBox>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const field = screen.getByRole('combobox', { name: 'ComboBox' })
    await expect.element(field).toHaveValue('abc123')

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect
        .poll(() => onSubmit)
        .toHaveBeenCalledWith({ combobox: 'abc123' }, expect.anything())
})

it('Filters with typeahead when filtering', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form onSubmit={onSubmit}>
            <FormComboBox
                defaultItems={[
                    { id: 'p0', textValue: 'Urgent' },
                    { id: 'p1', textValue: 'High' },
                    { id: 'p2', textValue: 'Medium' },
                    { id: 'p3', textValue: 'Low' },
                ]}
                name='combobox'
            >
                <Label>ComboBox</Label>
                <ComboBoxInput />
            </FormComboBox>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const field = screen.getByRole('combobox', { name: 'ComboBox' })
    await userEvent.click(field)
    await userEvent.type(field, 'Urgent')

    await expect.element(screen.getByRole('listbox')).toBeInTheDocument()

    const options = screen.getByRole('option')
    await expect.poll(() => options.elements()).toHaveLength(1)
    await userEvent.click(options.first())

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect.poll(() => onSubmit).toHaveBeenCalledWith({ combobox: 'p0' }, expect.anything())
})

it("Clearing combobox doesn't throw", async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form onSubmit={onSubmit}>
            <FormComboBox
                defaultItems={[
                    { id: 'p0', textValue: 'Urgent' },
                    { id: 'p1', textValue: 'High' },
                    { id: 'p2', textValue: 'Medium' },
                    { id: 'p3', textValue: 'Low' },
                ]}
                defaultSelectedKey={'p0'}
                name='combobox'
            >
                <Label>ComboBox</Label>
                <ComboBoxInput />
            </FormComboBox>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const field = screen.getByRole('combobox', { name: 'ComboBox' })
    await userEvent.click(field)
    await userEvent.clear(field)
    await userEvent.type(field, 'Urgent')

    await expect.element(screen.getByRole('listbox')).toBeInTheDocument()

    const options = screen.getByRole('option')
    await expect.poll(() => options.elements()).toHaveLength(1)
    await userEvent.click(options.first())

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect.poll(() => onSubmit).toHaveBeenCalledWith({ combobox: 'p0' }, expect.anything())
})
