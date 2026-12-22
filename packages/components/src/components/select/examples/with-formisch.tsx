'use client'

import type { Ref } from 'react'

import { Field, handleSubmit, useForm } from '@formisch/react'
import { Button, FieldError, Form, Label, Select, SelectButton } from '@ui-kit.ai/components'
import * as v from 'valibot'

// Formisch starts a string field at '', which v.string() accepts, so check that it isn't empty.
const schema = v.object({ license: v.pipe(v.string(), v.nonEmpty('Choose a license')) })

export default function SelectWithFormisch({
    onSubmit,
}: {
    onSubmit?: (values: { license: string }) => void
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
                path={['license']}
            >
                {(field) => (
                    <Select
                        isInvalid={field.errors !== null}
                        isRequired
                        items={[
                            { id: 'mit', textValue: 'MIT' },
                            { id: 'apache-2.0', textValue: 'Apache 2.0' },
                            { id: 'isc', textValue: 'ISC' },
                        ]}
                        name={field.props.name}
                        onBlur={field.props.onBlur}
                        onChange={(key) => field.onChange(key?.toString() ?? '')}
                        onFocus={field.props.onFocus}
                        value={field.input}
                    >
                        <Label>License</Label>
                        {/* Formisch focuses the element in its ref, so give it the control, not the field. */}
                        {/* Its type expects a form control, but Formisch only focuses it, so a button works. */}
                        <SelectButton ref={field.props.ref as Ref<HTMLButtonElement>} />
                        <FieldError>{field.errors?.[0]}</FieldError>
                    </Select>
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
