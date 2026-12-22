'use client'

import type { Ref } from 'react'

import { Field, handleSubmit, useForm } from '@formisch/react'
import { Button, FieldError, Form, Label, Select, SelectButton } from '@ui-kit.ai/components'
import * as v from 'valibot'

const schema = v.object({ license: v.pipe(v.string(), v.nonEmpty('Choose a license')) })

export default function SelectWithFormisch({
    onSubmit,
}: {
    onSubmit?: (values: { license: string }) => void
}) {
    const form = useForm({ initialInput: { license: '' }, schema })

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
                        value={field.input}
                    >
                        <Label>License</Label>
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
