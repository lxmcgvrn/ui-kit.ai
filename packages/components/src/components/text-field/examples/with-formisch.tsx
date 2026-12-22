'use client'

import { Field, handleSubmit, useForm } from '@formisch/react'
import { Button, FieldError, Form, Input, Label, TextField } from '@ui-kit.ai/components'
import * as v from 'valibot'

const schema = v.object({ name: v.pipe(v.string(), v.nonEmpty('Enter a package name')) })

export default function TextFieldWithFormisch({
    onSubmit,
}: {
    onSubmit?: (values: { name: string }) => void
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
                path={['name']}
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
                        <Label>Package name</Label>
                        {/* Formisch focuses the element in its ref, so give it the control, not the field. */}
                        <Input ref={field.props.ref} />
                        <FieldError>{field.errors?.[0]}</FieldError>
                    </TextField>
                )}
            </Field>
            <Button
                type='submit'
                variant='primary'
            >
                Publish
            </Button>
        </Form>
    )
}
