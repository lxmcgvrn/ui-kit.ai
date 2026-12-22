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

export default function CheckboxGroupWithReactHookForm({
    onSubmit,
}: {
    onSubmit?: (values: { events: string[] }) => void
}) {
    const { control, handleSubmit } = useForm({ defaultValues: { events: [] as string[] } })

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={handleSubmit((values) => onSubmit?.(values))}
            validationBehavior='aria'
        >
            <Controller
                control={control}
                name='events'
                render={({ field: { name, onBlur, onChange, ref, value }, fieldState }) => (
                    <CheckboxGroup
                        isInvalid={fieldState.invalid}
                        isRequired
                        name={name}
                        onBlur={onBlur}
                        onChange={onChange}
                        value={value}
                    >
                        <Label>Notify me about</Label>
                        {/* React Hook Form focuses the element in its ref, so give it the first checkbox, not the group. */}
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
