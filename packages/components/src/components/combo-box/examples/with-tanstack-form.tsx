'use client'

import { revalidateLogic, useForm } from '@tanstack/react-form'
import {
    Button,
    ComboBox,
    ComboBoxButton,
    ComboBoxFieldGroup,
    ComboBoxInput,
    FieldError,
    Form,
    Label,
} from '@ui-kit.ai/components'
import { useRef } from 'react'

export default function ComboBoxWithTanStackForm({
    onSubmit,
}: {
    onSubmit?: (values: { license: null | string }) => void
}) {
    const control = useRef<HTMLInputElement>(null)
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
                    <ComboBox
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
                        <ComboBoxFieldGroup>
                            <ComboBoxInput ref={control} />
                            <ComboBoxButton />
                        </ComboBoxFieldGroup>
                        <FieldError>{field.state.meta.errors[0]}</FieldError>
                    </ComboBox>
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
