'use client'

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
import { useFormik } from 'formik'
import { useRef } from 'react'

export default function ComboBoxWithFormik({
    onSubmit,
}: {
    onSubmit?: (values: { license: null | string }) => void
}) {
    const control = useRef<HTMLInputElement>(null)
    const formik = useFormik({
        initialValues: { license: null as null | string },
        onSubmit: (values) => onSubmit?.(values),
        validate,
    })
    const { error, touched } = formik.getFieldMeta('license')

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={(event) => {
                formik.handleSubmit(event)
                // Formik doesn't move focus, and sets its errors after this handler, so validate again.
                if (validate(formik.values).license !== undefined) {
                    control.current?.focus()
                }
            }}
            validationBehavior='aria'
        >
            <ComboBox
                isInvalid={touched && error !== undefined}
                isRequired
                items={[
                    { id: 'mit', textValue: 'MIT' },
                    { id: 'apache-2.0', textValue: 'Apache 2.0' },
                    { id: 'isc', textValue: 'ISC' },
                ]}
                name='license'
                onChange={(value) => formik.setFieldValue('license', value)}
                value={formik.values.license}
            >
                <Label>License</Label>
                <ComboBoxFieldGroup>
                    <ComboBoxInput ref={control} />
                    <ComboBoxButton />
                </ComboBoxFieldGroup>
                <FieldError>{error}</FieldError>
            </ComboBox>
            <Button
                type='submit'
                variant='primary'
            >
                Publish
            </Button>
        </Form>
    )
}

function validate(values: { license: null | string }) {
    return values.license !== null ? {} : { license: 'Choose a license' }
}
