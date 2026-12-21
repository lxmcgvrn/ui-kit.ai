'use client'

import { Button, FieldError, Form, Input, Label, TextField } from '@ui-kit.ai/components'
import { Controller, useForm } from 'react-hook-form'

export default function FormWithReactHookForm() {
    const { control, handleSubmit } = useForm({ defaultValues: { email: '', username: '' } })

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={handleSubmit(() => {})}
        >
            <Controller
                control={control}
                name='username'
                render={({ field: { name, onBlur, onChange, ref, value }, fieldState }) => (
                    <TextField
                        isInvalid={fieldState.invalid}
                        name={name}
                        onBlur={onBlur}
                        onChange={onChange}
                        validationBehavior='aria'
                        value={value}
                    >
                        <Label>Username</Label>
                        <Input ref={ref} />
                        <FieldError>{fieldState.error?.message}</FieldError>
                    </TextField>
                )}
                rules={{ required: 'Enter their username' }}
            />
            <Controller
                control={control}
                name='email'
                render={({ field: { name, onBlur, onChange, ref, value }, fieldState }) => (
                    <TextField
                        isInvalid={fieldState.invalid}
                        name={name}
                        onBlur={onBlur}
                        onChange={onChange}
                        type='email'
                        validationBehavior='aria'
                        value={value}
                    >
                        <Label>Email address</Label>
                        <Input ref={ref} />
                        <FieldError>{fieldState.error?.message}</FieldError>
                    </TextField>
                )}
                rules={{ required: 'Enter their email address' }}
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
