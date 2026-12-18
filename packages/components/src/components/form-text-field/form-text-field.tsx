'use client'

import type { ComponentProps } from 'react'

import { useController, useFormContext } from 'react-hook-form'

import type { Form } from '../form/form'

import { FieldError } from '../field-error/field-error'
import { Input } from '../input/input'
import { TextField } from '../text-field/text-field'

/**
 * A {@linkcode TextField} connected to its {@linkcode Form} with `react-hook-form`.
 */
export function FormTextField({
    children = <Input />,
    ...props
}: Omit<ComponentProps<typeof TextField>, 'children'> & {
    /**
     * The children of the component. A function may be provided to alter the children based on component state.
     */
    children?: ComponentProps<typeof TextField>['children']
}) {
    if (props.name == null) throw new Error('Form.TextField requires a name prop')

    const { control } = useFormContext()

    const {
        field: { disabled: isDisabled, name, onBlur, onChange, ref, value = '' },
        fieldState: { error, invalid },
    } = useController({
        control,
        defaultValue: props.value ?? props.defaultValue,
        name: props.name,
    })

    return (
        <TextField
            {...props}
            defaultValue={value}
            isDisabled={isDisabled}
            isInvalid={invalid}
            name={name}
            onBlur={onBlur}
            onChange={(v) => {
                onChange(v)
                props.onChange?.(v)
            }}
            ref={ref}
            validationBehavior='aria' // Let React Hook Form handle validation instead of the browser.
            value={value}
        >
            {(renderProps) => {
                return (
                    <>
                        {typeof children === 'function' ? children(renderProps) : children}
                        <FieldError>{error?.message}</FieldError>
                    </>
                )
            }}
        </TextField>
    )
}
FormTextField.displayName = 'FormTextField'
