'use client'

import { Button, CheckboxButton, CheckboxField, FieldError, Form } from '@ui-kit.ai/components'
import { useFormik } from 'formik'
import { useRef } from 'react'

export default function CheckboxFieldWithFormik({
    onSubmit,
}: {
    onSubmit?: (values: { agreed: boolean }) => void
}) {
    const control = useRef<HTMLInputElement>(null)
    const formik = useFormik({
        initialValues: { agreed: false },
        onSubmit: (values) => onSubmit?.(values),
        validate,
    })
    const { error, touched } = formik.getFieldMeta('agreed')

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={(event) => {
                formik.handleSubmit(event)
                // Formik doesn't move focus, and sets its errors after this handler, so validate again.
                if (validate(formik.values).agreed !== undefined) {
                    control.current?.focus()
                }
            }}
            validationBehavior='aria'
        >
            <CheckboxField
                inputRef={control}
                isInvalid={touched && error !== undefined}
                isRequired
                isSelected={formik.values.agreed}
                name='agreed'
                onChange={(value) => formik.setFieldValue('agreed', value)}
            >
                <CheckboxButton>I agree to the code of conduct</CheckboxButton>
                <FieldError>{error}</FieldError>
            </CheckboxField>
            <Button
                type='submit'
                variant='primary'
            >
                Join
            </Button>
        </Form>
    )
}

function validate(values: { agreed: boolean }) {
    return values.agreed ? {} : { agreed: 'Agree to the code of conduct to join' }
}
