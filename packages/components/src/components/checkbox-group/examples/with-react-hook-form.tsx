'use client'

import {
    Button,
    CheckboxButton,
    CheckboxField,
    CheckboxGroup,
    FieldError,
    Form,
    Label,
} from '@ui-kit.ai/components'
import { Controller, useForm } from 'react-hook-form'

export default function CheckboxGroupWithReactHookForm() {
    const { control, handleSubmit } = useForm({ defaultValues: { events: [] } })

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={handleSubmit(() => {})}
        >
            <Controller
                control={control}
                name='events'
                render={({ field: { name, onBlur, onChange, ref, value }, fieldState }) => (
                    <CheckboxGroup
                        isInvalid={fieldState.invalid}
                        name={name}
                        onBlur={onBlur}
                        onChange={onChange}
                        validationBehavior='aria'
                        value={value}
                    >
                        <Label>Notify me about</Label>
                        <CheckboxField
                            inputRef={ref}
                            value='releases'
                        >
                            <CheckboxButton>Releases</CheckboxButton>
                        </CheckboxField>
                        <CheckboxField value='advisories'>
                            <CheckboxButton>Security advisories</CheckboxButton>
                        </CheckboxField>
                        <FieldError>{fieldState.error?.message}</FieldError>
                    </CheckboxGroup>
                )}
                rules={{ required: 'Choose at least one' }}
            />
            <Button
                type='submit'
                variant='primary'
            >
                Save
            </Button>
        </Form>
    )
}
