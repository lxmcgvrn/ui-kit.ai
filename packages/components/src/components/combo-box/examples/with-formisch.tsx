'use client'

import { Field, handleSubmit, useForm } from '@formisch/react'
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
import * as v from 'valibot'

// Formisch starts a string field at '', which v.string() accepts, so check that it isn't empty.
const schema = v.object({ license: v.pipe(v.string(), v.nonEmpty('Choose a license')) })

export default function ComboBoxWithFormisch({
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
                    <ComboBox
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
                        <ComboBoxFieldGroup>
                            <ComboBoxInput ref={field.props.ref} />
                            <ComboBoxButton />
                        </ComboBoxFieldGroup>
                        <FieldError>{field.errors?.[0]}</FieldError>
                    </ComboBox>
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
