'use client'

import {
    Button,
    CheckboxButton,
    CheckboxField,
    CheckboxGroup,
    FieldError,
    Form,
    Label,
} from '@ui-kit.ai/components'
import { useFormik } from 'formik'
import { useRef } from 'react'

export default function CheckboxGroupWithFormik({
    onSubmit,
}: {
    onSubmit?: (values: { events: string[] }) => void
}) {
    const control = useRef<HTMLInputElement>(null)
    const formik = useFormik({
        initialValues: { events: [] as string[] },
        onSubmit: (values) => onSubmit?.(values),
        validate,
    })
    const { error, touched } = formik.getFieldMeta('events')

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={(event) => {
                formik.handleSubmit(event)
                // Formik doesn't move focus, and sets its errors after this handler, so validate again.
                if (validate(formik.values).events !== undefined) {
                    control.current?.focus()
                }
            }}
            validationBehavior='aria'
        >
            <CheckboxGroup
                isInvalid={touched && error !== undefined}
                isRequired
                name='events'
                onChange={(value) => formik.setFieldValue('events', value)}
                value={formik.values.events}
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
                <FieldError>{error}</FieldError>
            </CheckboxGroup>
            <Button
                type='submit'
                variant='primary'
            >
                Save
            </Button>
        </Form>
    )
}

function validate(values: { events: string[] }) {
    return values.events.length > 0 ? {} : { events: 'Choose at least one' }
}
