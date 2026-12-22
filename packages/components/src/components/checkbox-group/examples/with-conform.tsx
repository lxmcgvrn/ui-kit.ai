'use client'

import { BaseControl, useControl, useForm } from '@conform-to/react/future'
import { coerceFormValue } from '@conform-to/valibot/future'
import {
    Button,
    CheckboxButton,
    CheckboxField,
    CheckboxGroup,
    FieldError,
    Form,
    Label,
} from '@ui-kit.ai/components'
import { useRef } from 'react'
import * as v from 'valibot'

const schema = coerceFormValue(
    v.object({
        events: v.pipe(v.array(v.string()), v.minLength(1, 'Choose at least one')),
    })
)

export default function CheckboxGroupWithConform({
    onSubmit,
}: {
    onSubmit?: (values: { events: string[] }) => void
}) {
    const { fields, form } = useForm(schema, {
        onSubmit: (event, { value }) => {
            event.preventDefault()
            onSubmit?.(value)
        },
        shouldRevalidate: 'onInput',
    })
    const control = useRef<HTMLInputElement>(null)
    const { blur, change, options, register } = useControl({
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
                defaultValue={[]}
                multiple
                name={fields.events.name}
                ref={register}
                type='select'
            />
            <CheckboxGroup
                isInvalid={!fields.events.valid}
                isRequired
                onBlur={blur}
                onChange={change}
                value={options ?? []}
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
                <FieldError>{fields.events.errors}</FieldError>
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
