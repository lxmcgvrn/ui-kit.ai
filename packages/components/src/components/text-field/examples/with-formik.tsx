'use client'

import { Button, FieldError, Form, Input, Label, TextField } from '@ui-kit.ai/components'
import { useFormik } from 'formik'
import { useRef } from 'react'

export default function TextFieldWithFormik({
    onSubmit,
}: {
    onSubmit?: (values: { name: string }) => void
}) {
    const control = useRef<HTMLInputElement>(null)
    const formik = useFormik({
        initialValues: { name: '' },
        onSubmit: (values) => onSubmit?.(values),
        validate,
    })
    const { error, touched } = formik.getFieldMeta('name')

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={(event) => {
                formik.handleSubmit(event)
                // Formik doesn't move focus, and sets its errors after this handler, so validate again.
                if (validate(formik.values).name !== undefined) {
                    control.current?.focus()
                }
            }}
            validationBehavior='aria'
        >
            <TextField
                isInvalid={touched && error !== undefined}
                isRequired
                name='name'
                onChange={(value) => formik.setFieldValue('name', value)}
                value={formik.values.name}
            >
                <Label>Package name</Label>
                <Input ref={control} />
                <FieldError>{error}</FieldError>
            </TextField>
            <Button
                type='submit'
                variant='primary'
            >
                Publish
            </Button>
        </Form>
    )
}

function validate(values: { name: string }) {
    return values.name ? {} : { name: 'Enter a package name' }
}
