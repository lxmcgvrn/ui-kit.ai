'use client'

import { revalidateLogic, useForm } from '@tanstack/react-form'
import { Button, FieldError, Form, Label, Select, SelectButton } from '@ui-kit.ai/components'
import { useRef } from 'react'

export default function SelectWithTanStackForm({
    onSubmit,
}: {
    onSubmit?: (values: { license: null | string }) => void
}) {
    const control = useRef<HTMLButtonElement>(null)
    const form = useForm({
        defaultValues: { license: null as null | string },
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
                name='license'
                validators={{
                    onDynamic: ({ value }) => (value !== null ? undefined : 'Choose a license'),
                }}
            >
                {(field) => (
                    <Select
                        isInvalid={!field.state.meta.isValid}
                        isRequired
                        items={[
                            { id: 'mit', textValue: 'MIT' },
                            { id: 'apache-2.0', textValue: 'Apache 2.0' },
                            { id: 'isc', textValue: 'ISC' },
                        ]}
                        name={field.name}
                        onBlur={field.handleBlur}
                        onChange={(key) => field.handleChange(key?.toString() ?? null)}
                        value={field.state.value}
                    >
                        <Label>License</Label>
                        <SelectButton ref={control} />
                        <FieldError>{field.state.meta.errors[0]}</FieldError>
                    </Select>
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
