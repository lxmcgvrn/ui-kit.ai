'use client'

import { Button, FieldError, Form, Label, TextArea, TextField } from '@ui-kit.ai/components'
import { Controller, useForm } from 'react-hook-form'

export default function TextAreaWithReactHookForm() {
    const { control, handleSubmit } = useForm({ defaultValues: { notes: '' } })

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={handleSubmit(() => {})}
        >
            <Controller
                control={control}
                name='notes'
                render={({ field: { name, onBlur, onChange, ref, value }, fieldState }) => (
                    <TextField
                        isInvalid={fieldState.invalid}
                        name={name}
                        onBlur={onBlur}
                        onChange={onChange}
                        validationBehavior='aria'
                        value={value}
                    >
                        <Label>Release notes</Label>
                        <TextArea ref={ref} />
                        <FieldError>{fieldState.error?.message}</FieldError>
                    </TextField>
                )}
                rules={{ required: 'Write the release notes' }}
            />
            <Button
                type='submit'
                variant='primary'
            >
                Release
            </Button>
        </Form>
    )
}
