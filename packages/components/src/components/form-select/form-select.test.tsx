import { expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Button } from '../button/button'
import { FormResetOnSubmit } from '../form-reset-on-submit/form-reset-on-submit'
import { Form } from '../form/form'
import { Label } from '../label/label'
import { SelectButton } from '../select/select'
import { FormSelect } from './form-select'

it('submits form with `FormSelect`', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form onSubmit={onSubmit}>
            <FormSelect
                items={[{ id: 'abc123', textValue: 'abc123' }]}
                name='select'
            >
                <Label>Select</Label>
                <SelectButton />
            </FormSelect>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const field = screen.getByLabelText('Select').and(screen.getByRole('button'))
    await userEvent.click(field)

    await expect.element(screen.getByRole('listbox')).toBeInTheDocument()

    const option = screen.getByRole('option').first()
    await expect.element(option).toBeInTheDocument()
    await userEvent.click(option)

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect.poll(() => onSubmit).toHaveBeenCalledWith({ select: 'abc123' }, expect.anything())
})

it('`FormSelect` clears when reset after submission', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form onSubmit={onSubmit}>
            <FormResetOnSubmit />
            <FormSelect
                items={[{ id: 'abc123', textValue: 'abc123' }]}
                name='select'
            >
                <Label>Select</Label>
                <SelectButton />
            </FormSelect>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const field = screen.getByLabelText('Select').and(screen.getByRole('button'))
    await userEvent.click(field)

    await expect.element(screen.getByRole('listbox')).toBeInTheDocument()

    const option = screen.getByRole('option').first()
    await expect.element(option).toBeInTheDocument()
    await userEvent.click(option)

    await expect.element(field).toHaveTextContent('abc123')

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect.poll(() => onSubmit).toHaveBeenCalledWith({ select: 'abc123' }, expect.anything())

    await expect.element(field).not.toHaveTextContent('abc123')
})

it('handles `defaultValues` prop passed to `Form` correctly with `FormSelect`', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form
            onSubmit={onSubmit}
            options={{
                defaultValues: {
                    select: 'abc123',
                },
            }}
        >
            <FormSelect
                items={[{ id: 'abc123', textValue: 'abc123' }]}
                name='select'
            >
                <Label>Select</Label>
                <SelectButton />
            </FormSelect>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const field = screen.getByLabelText('Select')
    await expect.element(field).toHaveTextContent('abc123')

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect.poll(() => onSubmit).toHaveBeenCalledWith({ select: 'abc123' }, expect.anything())
})

it('handles `selectedKey` prop passed to `FormSelect`', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form onSubmit={onSubmit}>
            <FormSelect
                items={[{ id: 'abc123', textValue: 'abc123' }]}
                name='select'
                selectedKey='abc123'
            >
                <Label>Select</Label>
                <SelectButton />
            </FormSelect>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const field = screen.getByLabelText('Select')
    await expect.element(field).toHaveTextContent('abc123')

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect.poll(() => onSubmit).toHaveBeenCalledWith({ select: 'abc123' }, expect.anything())
})

it('handles `defaultSelectedKey` prop passed to `FormSelect`', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form onSubmit={onSubmit}>
            <FormSelect
                defaultSelectedKey='abc123'
                items={[{ id: 'abc123', textValue: 'abc123' }]}
                name='select'
            >
                <Label>Select</Label>
                <SelectButton />
            </FormSelect>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const field = screen.getByLabelText('Select')
    await expect.element(field).toHaveTextContent('abc123')

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect.poll(() => onSubmit).toHaveBeenCalledWith({ select: 'abc123' }, expect.anything())
})
