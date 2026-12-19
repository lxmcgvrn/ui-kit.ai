import { expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Button } from '../button/button'
import { FieldGroup } from '../field-group/field-group'
import { FormResetOnSubmit } from '../form-reset-on-submit/form-reset-on-submit'
import { Form } from '../form/form'
import { Input } from '../input/input'
import { Label } from '../label/label'
import { TextFieldClearButton } from '../text-field/text-field'
import { FormTextField } from './form-text-field'

it('submits form with `FormTextField`', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form onSubmit={onSubmit}>
            <FormTextField
                className='mb-4'
                name='email'
                type='email'
            >
                <Label>Email address (Text field)</Label>
                <FieldGroup>
                    <Input
                        isBorderless
                        placeholder='Enter your email address'
                    />
                    <TextFieldClearButton />
                </FieldGroup>
            </FormTextField>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const field = screen.getByLabelText('Email address (Text field)')
    await userEvent.type(field, 'test@example.com')

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect
        .poll(() => onSubmit)
        .toHaveBeenCalledWith({ email: 'test@example.com' }, expect.anything())
})

it('`FormTextField` clears when reset after submission', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form onSubmit={onSubmit}>
            <FormResetOnSubmit />
            <FormTextField
                className='mb-4'
                name='email'
                type='email'
            >
                <Label>Email address (Text field)</Label>
                <FieldGroup>
                    <Input
                        isBorderless
                        placeholder='Enter your email address'
                    />
                    <TextFieldClearButton />
                </FieldGroup>
            </FormTextField>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const field = screen.getByLabelText('Email address (Text field)')
    await userEvent.type(field, 'test@example.com')

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect
        .poll(() => onSubmit)
        .toHaveBeenCalledWith({ email: 'test@example.com' }, expect.anything())

    await expect.element(field).toHaveValue('')
})

it('handles `defaultValues` prop passed to `Form` correctly with `FormTextField`', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form
            onSubmit={onSubmit}
            options={{
                defaultValues: {
                    email: 'test@example.com',
                },
            }}
        >
            <FormTextField
                className='mb-4'
                name='email'
                type='email'
            >
                <Label>Email address (Text field)</Label>
                <FieldGroup>
                    <Input
                        isBorderless
                        placeholder='Enter your email address'
                    />
                    <TextFieldClearButton />
                </FieldGroup>
            </FormTextField>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const field = screen.getByLabelText('Email address (Text field)')
    await expect.element(field).toHaveValue('test@example.com')

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect
        .poll(() => onSubmit)
        .toHaveBeenCalledWith({ email: 'test@example.com' }, expect.anything())
})

it('handles `value` prop passed to `FormTextField`', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form onSubmit={onSubmit}>
            <FormTextField
                className='mb-4'
                name='email'
                type='email'
                value='test@example.com'
            >
                <Label>Email address (Text field)</Label>
                <FieldGroup>
                    <Input
                        isBorderless
                        placeholder='Enter your email address'
                    />
                    <TextFieldClearButton />
                </FieldGroup>
            </FormTextField>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const field = screen.getByLabelText('Email address (Text field)')
    await expect.element(field).toHaveValue('test@example.com')

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect
        .poll(() => onSubmit)
        .toHaveBeenCalledWith({ email: 'test@example.com' }, expect.anything())
})

it('handles `defaultValue` prop passed to `FormTextField`', async () => {
    const onSubmit = vi.fn().mockImplementation(() => null)

    const screen = await render(
        <Form onSubmit={onSubmit}>
            <FormTextField
                className='mb-4'
                defaultValue='test@example.com'
                name='email'
                type='email'
            >
                <Label>Email address (Text field)</Label>
                <FieldGroup>
                    <Input
                        isBorderless
                        placeholder='Enter your email address'
                    />
                    <TextFieldClearButton />
                </FieldGroup>
            </FormTextField>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    const field = screen.getByLabelText('Email address (Text field)')
    await expect.element(field).toHaveValue('test@example.com')

    const button = screen.getByText('Submit')
    await userEvent.click(button)

    await expect
        .poll(() => onSubmit)
        .toHaveBeenCalledWith({ email: 'test@example.com' }, expect.anything())
})

it('submits an empty value once `FormTextField` is cleared', async () => {
    const onSubmit = vi.fn()

    const screen = await render(
        <Form onSubmit={onSubmit}>
            <FormTextField name='email'>
                <Label>Email address</Label>
                <FieldGroup>
                    <Input isBorderless />
                    <TextFieldClearButton aria-label='Clear' />
                </FieldGroup>
            </FormTextField>
            <FormTextField name='name'>
                <Label>Name</Label>
                <Input />
            </FormTextField>
            <Button type='submit'>Submit</Button>
        </Form>
    )

    await userEvent.type(screen.getByLabelText('Email address'), 'test@example.com')
    await userEvent.type(screen.getByLabelText('Name'), 'Ada')
    await userEvent.click(screen.getByRole('button', { name: 'Clear' }))
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }))

    await expect
        .poll(() => onSubmit)
        .toHaveBeenCalledWith({ email: '', name: 'Ada' }, expect.anything())
})
