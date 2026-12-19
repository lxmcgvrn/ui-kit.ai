'use client'

import { useController, useFormContext } from 'react-hook-form'

import type { Form } from '../form/form'

import { useFormFieldRef } from '../../lib/use-form-field-ref'
import { CheckboxGroup, type CheckboxGroupProps } from '../checkbox-group/checkbox-group'
import { FieldError } from '../field-error/field-error'

export interface FormCheckboxGroupProps extends CheckboxGroupProps {}

/**
 * {@linkcode FormCheckboxGroup} is a {@linkcode CheckboxGroup} that gets its value and errors from its
 * {@linkcode Form}, by `name`.
 */
export function FormCheckboxGroup({ children, ...props }: FormCheckboxGroupProps) {
    if (props.name == null) throw new Error('FormCheckboxGroup requires a name prop')

    const { control } = useFormContext()

    const {
        field: { disabled: isDisabled, name, onBlur, onChange, ref, value = '' },
        fieldState: { error, invalid },
    } = useController({
        control,
        defaultValue: props.value ?? props.defaultValue ?? [],
        disabled: props.isDisabled,
        name: props.name,
    })

    return (
        <CheckboxGroup
            {...props}
            isDisabled={isDisabled}
            isInvalid={props.isInvalid === true || invalid}
            name={name}
            onBlur={onBlur}
            onChange={(k) => {
                onChange(k)
                props.onChange?.(k)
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
        </CheckboxGroup>
    )
}
FormCheckboxGroup.displayName = 'FormCheckboxGroup'
