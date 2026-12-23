'use client'

import { Button, FieldError, Form, Label, TextArea, TextField } from '@ui-kit.ai/components'
import { useFormik } from 'formik'
import { useRef } from 'react'

export default function TextAreaWithFormik({
    onSubmit,
}: {
    onSubmit?: (values: { notes: string }) => void
}) {
    const control = useRef<HTMLTextAreaElement>(null)
    const formik = useFormik({
        initialValues: { notes: '' },
        onSubmit: (values) => onSubmit?.(values),
        validate,
    })
    const { error, touched } = formik.getFieldMeta('notes')

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={(event) => {
                formik.handleSubmit(event)
                // Formik doesn't move focus, and sets its errors after this handler, so validate again.
                if (validate(formik.values).notes !== undefined) {
                    control.current?.focus()
                }
            }}
            validationBehavior='aria'
        >
            <TextField
                isInvalid={touched && error !== undefined}
                isRequired
                name='notes'
                onChange={(value) => formik.setFieldValue('notes', value)}
                value={formik.values.notes}
            >
                <Label>Release notes</Label>
                <TextArea ref={control} />
                <FieldError>{error}</FieldError>
            </TextField>
            <Button
                type='submit'
                variant='primary'
            >
                Release
            </Button>
        </Form>
    )
}

function validate(values: { notes: string }) {
    return values.notes ? {} : { notes: 'Write the release notes' }
}
