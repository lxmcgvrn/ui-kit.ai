'use client'

import { Button, ComboBox, ComboBoxInput, FieldError, Form, Label } from '@ui-kit.ai/components'
import { Controller, useForm } from 'react-hook-form'

export default function ComboBoxWithReactHookForm() {
    const { control, handleSubmit } = useForm({ defaultValues: { license: null } })

    return (
        <Form
            className='w-full max-w-sm'
            onSubmit={handleSubmit(() => {})}
        >
            <Controller
                control={control}
                name='license'
                render={({ field: { name, onBlur, onChange, ref, value }, fieldState }) => (
                    <ComboBox
                        isInvalid={fieldState.invalid}
                        items={[
                            { id: 'mit', textValue: 'MIT' },
                            { id: 'apache-2.0', textValue: 'Apache 2.0' },
                            { id: 'isc', textValue: 'ISC' },
                        ]}
                        name={name}
                        onBlur={onBlur}
                        onChange={onChange}
                        validationBehavior='aria'
                        value={value}
                    >
                        <Label>License</Label>
                        <ComboBoxInput ref={ref} />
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
