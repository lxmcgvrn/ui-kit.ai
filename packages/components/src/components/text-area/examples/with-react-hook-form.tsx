'use client'

import { Button, FieldError, Form, Label, TextArea, TextField } from '@ui-kit.ai/components'
import { Controller, useForm } from 'react-hook-form'

export default function TextAreaWithReactHookForm({
    onSubmit,
}: {
    onSubmit?: (values: { notes: string }) => void
}) {
    const { control, handleSubmit } = useForm({ defaultValues: { notes: '' } })

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={handleSubmit((values) => onSubmit?.(values))}
            validationBehavior='aria'
        >
            <Controller
                control={control}
                name='notes'
                render={({ field: { name, onBlur, onChange, ref, value }, fieldState }) => (
                    <TextField
                        isInvalid={fieldState.invalid}
                        isRequired
                        name={name}
                        onBlur={onBlur}
                        onChange={onChange}
                        value={value}
                    >
                        <Label>Release notes</Label>
                        {/* React Hook Form focuses the element in its ref, so give it the control, not the field. */}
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
