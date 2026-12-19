'use client'

import { useController, useFormContext } from 'react-hook-form'

import type { OptionsSchema } from '../../types/options'
import type { Form } from '../form/form'

import { useFormFieldRef } from '../../lib/use-form-field-ref'
import { FieldError } from '../field-error/field-error'
import { Select, type SelectProps } from '../select/select'

export interface FormSelectProps<
    T extends OptionsSchema<'listbox'> = OptionsSchema<'listbox'>,
> extends SelectProps<T> {}

/**
 * {@linkcode FormSelect} is a {@linkcode Select} that gets its value and validation errors from its own
 * {@linkcode Form}, by `name`.
 */
export function FormSelect<T extends OptionsSchema<'listbox'> = OptionsSchema<'listbox'>>({
    children,
    ...props
}: FormSelectProps<T>) {
    if (props.name == null) throw new Error('FormSelect requires a name prop')

    const { control } = useFormContext()

    const {
        field: { disabled: isDisabled, name, onBlur, onChange, ref, value },
        fieldState: { error, invalid },
    } = useController({
        control,
        defaultValue: props.value ?? props.defaultValue,
        disabled: props.isDisabled,
        name: props.name,
    })

    return (
        <Select
            {...props}
            isDisabled={isDisabled}
            isInvalid={props.isInvalid === true || invalid}
            name={name}
            onBlur={onBlur}
            onChange={(key) => {
                onChange(key)
                props.onChange?.(key)
            }}
            ref={useFormFieldRef(ref, props.ref)}
            validationBehavior='aria' // Let React Hook Form handle validation instead of the browser.
            value={value ?? null}
        >
            {(renderProps) => {
                return (
                    <>
                        {typeof children === 'function' ? children(renderProps) : children}
                        <FieldError>{error?.message}</FieldError>
                    </>
                )
            }}
        </Select>
    )
}
FormSelect.displayName = 'FormSelect'
