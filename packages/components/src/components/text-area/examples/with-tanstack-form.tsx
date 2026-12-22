'use client'

import { revalidateLogic, useForm } from '@tanstack/react-form'
import { Button, FieldError, Form, Label, TextArea, TextField } from '@ui-kit.ai/components'
import { useRef } from 'react'

export default function TextAreaWithTanStackForm({
    onSubmit,
}: {
    onSubmit?: (values: { notes: string }) => void
}) {
    const control = useRef<HTMLTextAreaElement>(null)
    const form = useForm({
        defaultValues: { notes: '' },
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
                name='notes'
                validators={{
                    onDynamic: ({ value }) => (value ? undefined : 'Write the release notes'),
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
                        <Label>Release notes</Label>
                        <TextArea ref={control} />
                        <FieldError>{field.state.meta.errors[0]}</FieldError>
                    </TextField>
                )}
            </form.Field>
            <Button
                type='submit'
                variant='primary'
            >
                Release
            </Button>
        </Form>
    )
}
