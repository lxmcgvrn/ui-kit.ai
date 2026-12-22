'use client'

import { Field, handleSubmit, useForm } from '@formisch/react'
import { Button, FieldError, Form, Label, TextArea, TextField } from '@ui-kit.ai/components'
import * as v from 'valibot'

const schema = v.object({ notes: v.pipe(v.string(), v.nonEmpty('Write the release notes')) })

export default function TextAreaWithFormisch({
    onSubmit,
}: {
    onSubmit?: (values: { notes: string }) => void
}) {
    const form = useForm({ schema })

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={handleSubmit(form, (output) => onSubmit?.(output))}
            validationBehavior='aria'
        >
            <Field
                of={form}
                path={['notes']}
            >
                {(field) => (
                    <TextField
                        isInvalid={field.errors !== null}
                        isRequired
                        name={field.props.name}
                        onBlur={field.props.onBlur}
                        onChange={field.onChange}
                        onFocus={field.props.onFocus}
                        value={field.input}
                    >
                        <Label>Release notes</Label>
                        {/* Formisch focuses the element in its ref, so give it the control, not the field. */}
                        <TextArea ref={field.props.ref} />
                        <FieldError>{field.errors?.[0]}</FieldError>
                    </TextField>
                )}
            </Field>
            <Button
                type='submit'
                variant='primary'
            >
                Release
            </Button>
        </Form>
    )
}
