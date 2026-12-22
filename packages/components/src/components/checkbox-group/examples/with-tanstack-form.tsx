'use client'

import { revalidateLogic, useForm } from '@tanstack/react-form'
import {
    Button,
    CheckboxButton,
    CheckboxField,
    CheckboxGroup,
    FieldError,
    Form,
    Label,
} from '@ui-kit.ai/components'
import { useRef } from 'react'

export default function CheckboxGroupWithTanStackForm({
    onSubmit,
}: {
    onSubmit?: (values: { events: string[] }) => void
}) {
    const control = useRef<HTMLInputElement>(null)
    const form = useForm({
        defaultValues: { events: [] as string[] },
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
                name='events'
                validators={{
                    onDynamic: ({ value }) =>
                        value.length > 0 ? undefined : 'Choose at least one',
                }}
            >
                {(field) => (
                    <CheckboxGroup
                        isInvalid={!field.state.meta.isValid}
                        isRequired
                        name={field.name}
                        onBlur={field.handleBlur}
                        onChange={field.handleChange}
                        value={field.state.value}
                    >
                        <Label>Notify me about</Label>
                        <CheckboxField
                            inputRef={control}
                            value='releases'
                        >
                            <CheckboxButton>Releases</CheckboxButton>
                        </CheckboxField>
                        <CheckboxField value='advisories'>
                            <CheckboxButton>Security advisories</CheckboxButton>
                        </CheckboxField>
                        <FieldError>{field.state.meta.errors[0]}</FieldError>
                    </CheckboxGroup>
                )}
            </form.Field>
            <Button
                type='submit'
                variant='primary'
            >
                Save
            </Button>
        </Form>
    )
}
