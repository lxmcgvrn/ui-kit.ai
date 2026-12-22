'use client'

import { Button, FieldError, Form, Input, Label, TextField } from '@ui-kit.ai/components'
import { Controller, useForm } from 'react-hook-form'

export default function FormWithReactHookForm({
    onSubmit,
}: {
    onSubmit?: (values: { email: string; username: string }) => void
}) {
    const { control, handleSubmit } = useForm({ defaultValues: { email: '', username: '' } })

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={handleSubmit((values) => onSubmit?.(values))}
            validationBehavior='aria'
        >
            <Controller
                control={control}
                name='email'
                render={({ field: { name, onBlur, onChange, ref, value }, fieldState }) => (
                    <TextField
                        isInvalid={fieldState.invalid}
                        isRequired
                        name={name}
                        onBlur={onBlur}
                        onChange={onChange}
                        type='email'
                        value={value}
                    >
                        <Label>Email address</Label>
                        {/* React Hook Form focuses the element in its ref, so give it the control, not the field. */}
                        <Input ref={ref} />
                        <FieldError>{fieldState.error?.message}</FieldError>
                    </TextField>
                )}
                rules={{ required: 'Enter their email address' }}
            />
            <Controller
                control={control}
                name='username'
                render={({ field: { name, onBlur, onChange, ref, value }, fieldState }) => (
                    <TextField
                        isInvalid={fieldState.invalid}
                        isRequired
                        name={name}
                        onBlur={onBlur}
                        onChange={onChange}
                        value={value}
                    >
                        <Label>Username</Label>
                        <Input ref={ref} />
                        <FieldError>{fieldState.error?.message}</FieldError>
                    </TextField>
                )}
                rules={{ required: 'Enter their username' }}
            />
            <Button
                type='submit'
                variant='primary'
            >
                Send invite
            </Button>
        </Form>
    )
}
