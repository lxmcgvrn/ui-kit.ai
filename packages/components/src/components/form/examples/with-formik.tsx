'use client'

import { Button, FieldError, Form, Input, Label, TextField } from '@ui-kit.ai/components'
import { useFormik } from 'formik'
import { useRef } from 'react'

export default function FormWithFormik({
    onSubmit,
}: {
    onSubmit?: (values: { email: string; username: string }) => void
}) {
    const emailInput = useRef<HTMLInputElement>(null)
    const usernameInput = useRef<HTMLInputElement>(null)
    const formik = useFormik({
        initialValues: { email: '', username: '' },
        onSubmit: (values) => onSubmit?.(values),
        validate,
    })
    const email = formik.getFieldMeta('email')
    const username = formik.getFieldMeta('username')

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={(event) => {
                formik.handleSubmit(event)
                // Formik doesn't move focus, and sets its errors after this handler, so validate again.
                const errors = validate(formik.values)
                if (errors.email !== undefined) {
                    emailInput.current?.focus()
                } else if (errors.username !== undefined) {
                    usernameInput.current?.focus()
                }
            }}
            validationBehavior='aria'
        >
            <TextField
                isInvalid={email.touched && email.error !== undefined}
                isRequired
                name='email'
                onChange={(value) => formik.setFieldValue('email', value)}
                type='email'
                value={formik.values.email}
            >
                <Label>Email address</Label>
                <Input ref={emailInput} />
                <FieldError>{email.error}</FieldError>
            </TextField>
            <TextField
                isInvalid={username.touched && username.error !== undefined}
                isRequired
                name='username'
                onChange={(value) => formik.setFieldValue('username', value)}
                value={formik.values.username}
            >
                <Label>Username</Label>
                <Input ref={usernameInput} />
                <FieldError>{username.error}</FieldError>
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

function validate(values: { email: string; username: string }) {
    return {
        ...(values.email ? {} : { email: 'Enter their email address' }),
        ...(values.username ? {} : { username: 'Enter their username' }),
    }
}
