'use client'

import { useForm } from '@conform-to/react/future'
import { coerceFormValue } from '@conform-to/valibot/future'
import { Button, FieldError, Form, Input, Label, TextField } from '@ui-kit.ai/components'
import * as v from 'valibot'

const schema = coerceFormValue(v.object({ name: v.string('Enter a package name') }))

export default function TextFieldWithConform({
    onSubmit,
}: {
    onSubmit?: (values: { name: string }) => void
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
                isInvalid={!fields.name.valid}
                isRequired
                name={fields.name.name}
            >
                <Label>Package name</Label>
                <Input />
                <FieldError>{fields.name.errors}</FieldError>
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
