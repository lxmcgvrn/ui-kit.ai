'use client'

import { useForm } from '@conform-to/react/future'
import { coerceFormValue } from '@conform-to/valibot/future'
import { Button, FieldError, Form, Label, TextArea, TextField } from '@ui-kit.ai/components'
import * as v from 'valibot'

const schema = coerceFormValue(v.object({ notes: v.string('Write the release notes') }))

export default function TextAreaWithConform({
    onSubmit,
}: {
    onSubmit?: (values: { notes: string }) => void
}) {
    const { fields, form } = useForm(schema, {
        onSubmit: (event, { value }) => {
            event.preventDefault()
            onSubmit?.(value)
        },
        shouldRevalidate: 'onInput',
    })

    return (
        <Form
            {...form.props}
            className='w-full max-w-sm'
            validationBehavior='aria'
        >
            <TextField
                isInvalid={!fields.notes.valid}
                isRequired
                name={fields.notes.name}
            >
                <Label>Release notes</Label>
                <TextArea />
                <FieldError>{fields.notes.errors}</FieldError>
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
