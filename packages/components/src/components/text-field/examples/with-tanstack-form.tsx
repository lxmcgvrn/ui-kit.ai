'use client'

import { revalidateLogic, useForm } from '@tanstack/react-form'
import { Button, FieldError, Form, Input, Label, TextField } from '@ui-kit.ai/components'
import { useRef } from 'react'

export default function TextFieldWithTanStackForm({
    onSubmit,
}: {
    onSubmit?: (values: { name: string }) => void
}) {
    const control = useRef<HTMLInputElement>(null)
    const form = useForm({
        defaultValues: { name: '' },
        onSubmit: ({ value }) => onSubmit?.(value),
        // TanStack Form doesn't move focus, so focus the control when a submit fails.
        onSubmitInvalid: () => control.current?.focus(),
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
                name='name'
                validators={{
                    onDynamic: ({ value }) => (value ? undefined : 'Enter a package name'),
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
                        <Label>Package name</Label>
                        <Input ref={control} />
                        <FieldError>{field.state.meta.errors[0]}</FieldError>
                    </TextField>
                )}
            </form.Field>
            <Button
                type='submit'
                variant='primary'
            >
                Publish
            </Button>
        </Form>
    )
}
