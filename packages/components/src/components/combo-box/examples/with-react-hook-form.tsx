'use client'

import {
    Button,
    ComboBox,
    ComboBoxButton,
    ComboBoxFieldGroup,
    ComboBoxInput,
    FieldError,
    Form,
    Label,
} from '@ui-kit.ai/components'
import { Controller, useForm } from 'react-hook-form'

export default function ComboBoxWithReactHookForm({
    onSubmit,
}: {
    onSubmit?: (values: { license: null | string }) => void
}) {
    const { control, handleSubmit } = useForm({ defaultValues: { license: null as null | string } })

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={handleSubmit((values) => onSubmit?.(values))}
            validationBehavior='aria'
        >
            <Controller
                control={control}
                name='license'
                render={({ field: { name, onBlur, onChange, ref, value }, fieldState }) => (
                    <ComboBox
                        isInvalid={fieldState.invalid}
                        isRequired
                        items={[
                            { id: 'mit', textValue: 'MIT' },
                            { id: 'apache-2.0', textValue: 'Apache 2.0' },
                            { id: 'isc', textValue: 'ISC' },
                        ]}
                        name={name}
                        onBlur={onBlur}
                        onChange={onChange}
                        value={value}
                    >
                        <Label>License</Label>
                        {/* React Hook Form focuses the element in its ref, so give it the control, not the field. */}
                        <ComboBoxFieldGroup>
                            <ComboBoxInput ref={ref} />
                            <ComboBoxButton />
                        </ComboBoxFieldGroup>
                        <FieldError>{fieldState.error?.message}</FieldError>
                    </ComboBox>
                )}
                rules={{ required: 'Choose a license' }}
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
