'use client'

import { Field, handleSubmit, useForm } from '@formisch/react'
import { Button, CheckboxButton, CheckboxField, FieldError, Form } from '@ui-kit.ai/components'
import * as v from 'valibot'

const schema = v.object({
    agreed: v.pipe(v.boolean(), v.value(true, 'Agree to the code of conduct to join')),
})

export default function CheckboxFieldWithFormisch({
    onSubmit,
}: {
    onSubmit?: (values: { agreed: boolean }) => void
}) {
    const form = useForm({ initialInput: { agreed: false }, schema })

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={handleSubmit(form, (output) => onSubmit?.(output))}
            validationBehavior='aria'
        >
            <Field
                of={form}
                path={['agreed']}
            >
                {(field) => (
                    <CheckboxField
                        inputRef={field.props.ref}
                        isInvalid={field.errors !== null}
                        isRequired
                        isSelected={field.input}
                        name={field.props.name}
                        onBlur={field.props.onBlur}
                        onChange={field.onChange}
                        onFocus={field.props.onFocus}
                    >
                        <CheckboxButton>I agree to the code of conduct</CheckboxButton>
                        <FieldError>{field.errors?.[0]}</FieldError>
                    </CheckboxField>
                )}
            </Field>
            <Button
                type='submit'
                variant='primary'
            >
                Join
            </Button>
        </Form>
    )
}
