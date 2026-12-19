'use client'

import { useController, useFormContext } from 'react-hook-form'

import type { Form } from '../form/form'

import { useFormFieldRef } from '../../lib/use-form-field-ref'
import { FieldError } from '../field-error/field-error'
import { Input } from '../input/input'
import { TextField, type TextFieldProps } from '../text-field/text-field'

export interface FormTextFieldProps extends Omit<TextFieldProps, 'children'> {
    /**
     * The children of the component. A function may be provided to alter the children based on component state.
     */
    children?: TextFieldProps['children']
}

/**
 * {@linkcode FormTextField} is a {@linkcode TextField} that gets its value and errors from its {@linkcode Form}, by its
 * `name` prop.
 */
export function FormTextField({ children = <Input />, ...props }: FormTextFieldProps) {
    if (props.name == null) throw new Error('Form.TextField requires a name prop')

    const { control } = useFormContext()

    const {
        field: { disabled: isDisabled, name, onBlur, onChange, ref, value = '' },
        fieldState: { error, invalid },
    } = useController({
        control,
        defaultValue: props.value ?? props.defaultValue,
        disabled: props.isDisabled,
        name: props.name,
    })

    return (
        <TextField
            {...props}
            defaultValue={value}
            isDisabled={isDisabled}
            isInvalid={props.isInvalid === true || invalid}
            name={name}
            onBlur={onBlur}
            onChange={(v) => {
                onChange(v)
                props.onChange?.(v)
            }}
            ref={useFormFieldRef(ref, props.ref)}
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
