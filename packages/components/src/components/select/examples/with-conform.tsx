'use client'

import { BaseControl, useControl, useForm } from '@conform-to/react/future'
import { coerceFormValue } from '@conform-to/valibot/future'
import { Button, FieldError, Form, Label, Select, SelectButton } from '@ui-kit.ai/components'
import { useRef } from 'react'
import * as v from 'valibot'

const schema = coerceFormValue(v.object({ license: v.string('Choose a license') }))

export default function SelectWithConform({
    onSubmit,
}: {
    onSubmit?: (values: { license: string }) => void
}) {
    const { fields, form } = useForm(schema, {
        onSubmit: (event, { value }) => {
            event.preventDefault()
            onSubmit?.(value)
        },
        shouldRevalidate: 'onInput',
    })
    const control = useRef<HTMLButtonElement>(null)
    const { blur, change, register, value } = useControl({
        onFocus: () => control.current?.focus(),
    })

    return (
        <Form
            {...form.props}
            className='w-full max-w-sm'
            validationBehavior='aria'
        >
            {/* React Aria sets this value without an input event, so Conform reads a named base control in its place. */}
            <BaseControl
                defaultValue=''
                name={fields.license.name}
                ref={register}
            />
            <Select
                isInvalid={!fields.license.valid}
                isRequired
                items={[
                    { id: 'mit', textValue: 'MIT' },
                    { id: 'apache-2.0', textValue: 'Apache 2.0' },
                    { id: 'isc', textValue: 'ISC' },
                ]}
                onBlur={blur}
                onChange={(key) => change(key?.toString() ?? null)}
                value={value ?? null}
            >
                <Label>License</Label>
                <SelectButton ref={control} />
                <FieldError>{fields.license.errors}</FieldError>
            </Select>
            <Button
                type='submit'
                variant='primary'
            >
                Publish
            </Button>
        </Form>
    )
}
