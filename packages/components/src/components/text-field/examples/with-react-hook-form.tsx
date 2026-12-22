'use client'

import { Button, FieldError, Form, Input, Label, TextField } from '@ui-kit.ai/components'
import { Controller, useForm } from 'react-hook-form'

export default function TextFieldWithReactHookForm({
    onSubmit,
}: {
    onSubmit?: (values: { name: string }) => void
}) {
    const { control, handleSubmit } = useForm({ defaultValues: { name: '' } })

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={handleSubmit((values) => onSubmit?.(values))}
            validationBehavior='aria'
        >
            <Controller
                control={control}
                name='name'
                render={({ field: { name, onBlur, onChange, ref, value }, fieldState }) => (
                    <TextField
                        isInvalid={fieldState.invalid}
                        isRequired
                        name={name}
                        onBlur={onBlur}
                        onChange={onChange}
                        value={value}
                    >
                        <Label>Package name</Label>
                        {/* React Hook Form focuses the element in its ref, so give it the control, not the field. */}
                        <Input ref={ref} />
                        <FieldError>{fieldState.error?.message}</FieldError>
                    </TextField>
                )}
                rules={{ required: 'Enter a package name' }}
            />
            <Button
                type='submit'
                variant='primary'
            >
                Publish
            </Button>
        </Form>
    )
}
