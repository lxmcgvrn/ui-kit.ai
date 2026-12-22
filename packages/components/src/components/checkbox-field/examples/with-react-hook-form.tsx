'use client'

import { Button, CheckboxButton, CheckboxField, FieldError, Form } from '@ui-kit.ai/components'
import { Controller, useForm } from 'react-hook-form'

export default function CheckboxFieldWithReactHookForm({
    onSubmit,
}: {
    onSubmit?: (values: { agreed: boolean }) => void
}) {
    const { control, handleSubmit } = useForm({ defaultValues: { agreed: false } })

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={handleSubmit((values) => onSubmit?.(values))}
            validationBehavior='aria'
        >
            <Controller
                control={control}
                name='agreed'
                render={({ field: { name, onBlur, onChange, ref, value }, fieldState }) => (
                    <CheckboxField
                        inputRef={ref}
                        isInvalid={fieldState.invalid}
                        isRequired
                        isSelected={value}
                        name={name}
                        onBlur={onBlur}
                        onChange={onChange}
                    >
                        <CheckboxButton>I agree to the code of conduct</CheckboxButton>
                        <FieldError>{fieldState.error?.message}</FieldError>
                    </CheckboxField>
                )}
                rules={{ required: 'Agree to the code of conduct to join' }}
            />
            <Button
                type='submit'
                variant='primary'
            >
                Join
            </Button>
        </Form>
    )
}
