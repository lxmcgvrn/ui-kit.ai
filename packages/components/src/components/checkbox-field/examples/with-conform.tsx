'use client'

import { BaseControl, useControl, useForm } from '@conform-to/react/future'
import { coerceFormValue } from '@conform-to/valibot/future'
import { Button, CheckboxButton, CheckboxField, FieldError, Form } from '@ui-kit.ai/components'
import { useRef } from 'react'
import * as v from 'valibot'

// An unchecked box sends nothing, so count it as false.
const schema = coerceFormValue(
    v.object({
        agreed: v.pipe(
            v.optional(v.boolean(), false),
            v.value(true, 'Agree to the code of conduct to join')
        ),
    })
)

export default function CheckboxFieldWithConform({
    onSubmit,
}: {
    onSubmit?: (values: { agreed: boolean }) => void
}) {
    const { fields, form } = useForm(schema, {
        onSubmit: (event, { value }) => {
            event.preventDefault()
            onSubmit?.(value)
        },
        shouldRevalidate: 'onInput',
    })
    const control = useRef<HTMLInputElement>(null)
    const { blur, change, checked, register } = useControl({
        defaultChecked: false,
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
                defaultChecked={false}
                name={fields.agreed.name}
                ref={register}
                type='checkbox'
            />
            <CheckboxField
                inputRef={control}
                isInvalid={!fields.agreed.valid}
                isRequired
                isSelected={checked ?? false}
                onBlur={blur}
                onChange={change}
            >
                <CheckboxButton>I agree to the code of conduct</CheckboxButton>
                <FieldError>{fields.agreed.errors}</FieldError>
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
