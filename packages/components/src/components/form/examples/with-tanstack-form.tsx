'use client'

import { revalidateLogic, useForm } from '@tanstack/react-form'
import { Button, FieldError, Form, Input, Label, TextField } from '@ui-kit.ai/components'
import { useRef } from 'react'

export default function FormWithTanStackForm({
    onSubmit,
}: {
    onSubmit?: (values: { email: string; username: string }) => void
}) {
    const emailInput = useRef<HTMLInputElement>(null)
    const usernameInput = useRef<HTMLInputElement>(null)
    const form = useForm({
        defaultValues: { email: '', username: '' },
        onSubmit: ({ value }) => onSubmit?.(value),
        // TanStack Form doesn't move focus, so focus the first invalid control when a submit fails.
        onSubmitInvalid: ({ formApi }) => {
            if (formApi.getFieldMeta('email')?.isValid === false) {
                emailInput.current?.focus()
            } else {
                usernameInput.current?.focus()
            }
        },
        validationLogic: revalidateLogic(),
    })

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={(event) => {
                event.preventDefault()
                void form.handleSubmit()
            }}
            validationBehavior='aria'
        >
            <form.Field
                name='email'
                validators={{
                    onDynamic: ({ value }) => (value ? undefined : 'Enter their email address'),
                }}
            >
                {(field) => (
                    <TextField
                        isInvalid={!field.state.meta.isValid}
                        isRequired
                        name={field.name}
                        onBlur={field.handleBlur}
                        onChange={field.handleChange}
                        type='email'
                        value={field.state.value}
                    >
                        <Label>Email address</Label>
                        <Input ref={emailInput} />
                        <FieldError>{field.state.meta.errors[0]}</FieldError>
                    </TextField>
                )}
            </form.Field>
            <form.Field
                name='username'
                validators={{
                    onDynamic: ({ value }) => (value ? undefined : 'Enter their username'),
                }}
            >
                {(field) => (
                    <TextField
                        isInvalid={!field.state.meta.isValid}
                        isRequired
                        name={field.name}
                        onBlur={field.handleBlur}
                        onChange={field.handleChange}
                        value={field.state.value}
                    >
                        <Label>Username</Label>
                        <Input ref={usernameInput} />
                        <FieldError>{field.state.meta.errors[0]}</FieldError>
                    </TextField>
                )}
            </form.Field>
            <Button
                type='submit'
                variant='primary'
            >
                Send invite
            </Button>
        </Form>
    )
}
