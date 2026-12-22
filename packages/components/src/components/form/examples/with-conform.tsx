'use client'

import { useForm } from '@conform-to/react/future'
import { coerceFormValue } from '@conform-to/valibot/future'
import { Button, FieldError, Form, Input, Label, TextField } from '@ui-kit.ai/components'
import * as v from 'valibot'

const schema = coerceFormValue(
    v.object({
        email: v.string('Enter their email address'),
        username: v.string('Enter their username'),
    })
)

export default function FormWithConform({
    onSubmit,
}: {
    onSubmit?: (values: { email: string; username: string }) => void
}) {
    const { fields, form } = useForm(schema, {
        onSubmit: (event, { value }) => {
            event.preventDefault()
            onSubmit?.(value)
        },
        shouldRevalidate: 'onInput',
    })

    return (
        <Form
            {...form.props}
            className='w-full max-w-sm'
            validationBehavior='aria'
        >
            <TextField
                isInvalid={!fields.email.valid}
                isRequired
                name={fields.email.name}
                type='email'
            >
                <Label>Email address</Label>
                <Input />
                <FieldError>{fields.email.errors}</FieldError>
            </TextField>
            <TextField
                isInvalid={!fields.username.valid}
                isRequired
                name={fields.username.name}
            >
                <Label>Username</Label>
                <Input />
                <FieldError>{fields.username.errors}</FieldError>
            </TextField>
            <Button
                type='submit'
                variant='primary'
            >
                Send invite
            </Button>
        </Form>
    )
}
