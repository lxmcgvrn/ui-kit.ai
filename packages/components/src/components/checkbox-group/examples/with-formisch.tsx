'use client'

import { Field, handleSubmit, useForm } from '@formisch/react'
import {
    Button,
    CheckboxButton,
    CheckboxField,
    CheckboxGroup,
    FieldError,
    Form,
    Label,
} from '@ui-kit.ai/components'
import * as v from 'valibot'

const schema = v.object({
    events: v.pipe(v.array(v.string()), v.minLength(1, 'Choose at least one')),
})

export default function CheckboxGroupWithFormisch({
    onSubmit,
}: {
    onSubmit?: (values: { events: string[] }) => void
}) {
    const form = useForm({ initialInput: { events: [] }, schema })

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={handleSubmit(form, (output) => onSubmit?.(output))}
            validationBehavior='aria'
        >
            <Field
                of={form}
                path={['events']}
            >
                {(field) => (
                    <CheckboxGroup
                        isInvalid={field.errors !== null}
                        isRequired
                        name={field.props.name}
                        onBlur={field.props.onBlur}
                        onChange={field.onChange}
                        value={field.input}
                    >
                        <Label>Notify me about</Label>
                        <CheckboxField
                            inputRef={field.props.ref}
                            value='releases'
                        >
                            <CheckboxButton>Releases</CheckboxButton>
                        </CheckboxField>
                        <CheckboxField value='advisories'>
                            <CheckboxButton>Security advisories</CheckboxButton>
                        </CheckboxField>
                        <FieldError>{field.errors?.[0]}</FieldError>
                    </CheckboxGroup>
                )}
            </Field>
            <Button
                type='submit'
                variant='primary'
            >
                Save
            </Button>
        </Form>
    )
}
