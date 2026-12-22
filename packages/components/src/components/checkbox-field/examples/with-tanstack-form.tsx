'use client'

import { revalidateLogic, useForm } from '@tanstack/react-form'
import { Button, CheckboxButton, CheckboxField, FieldError, Form } from '@ui-kit.ai/components'
import { useRef } from 'react'

export default function CheckboxFieldWithTanStackForm({
    onSubmit,
}: {
    onSubmit?: (values: { agreed: boolean }) => void
}) {
    const control = useRef<HTMLInputElement>(null)
    const form = useForm({
        defaultValues: { agreed: false },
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
                name='agreed'
                validators={{
                    onDynamic: ({ value }) =>
                        value ? undefined : 'Agree to the code of conduct to join',
                }}
            >
                {(field) => (
                    <CheckboxField
                        inputRef={control}
                        isInvalid={!field.state.meta.isValid}
                        isRequired
                        isSelected={field.state.value}
                        name={field.name}
                        onBlur={field.handleBlur}
                        onChange={field.handleChange}
                    >
                        <CheckboxButton>I agree to the code of conduct</CheckboxButton>
                        <FieldError>{field.state.meta.errors[0]}</FieldError>
                    </CheckboxField>
                )}
            </form.Field>
            <Button
                type='submit'
                variant='primary'
            >
                Join
            </Button>
        </Form>
    )
}
