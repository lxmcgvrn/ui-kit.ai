'use client'

import { useController, useFormContext } from 'react-hook-form'

import type { OptionsSchema } from '../../types/options'
import type { Form } from '../form/form'

import { useFormFieldRef } from '../../lib/use-form-field-ref'
import { ComboBox, type ComboBoxProps } from '../combo-box/combo-box'
import { FieldError } from '../field-error/field-error'

export interface FormComboBoxProps<
    T extends OptionsSchema<'listbox'> = OptionsSchema<'listbox'>,
> extends ComboBoxProps<T> {}

/**
 * {@linkcode FormComboBox} is a {@linkcode ComboBox} that gets its value and validation errors from its
 * {@linkcode Form}, by `name`.
 */
export function FormComboBox<T extends OptionsSchema<'listbox'> = OptionsSchema<'listbox'>>({
    children,
    ...props
}: FormComboBoxProps<T>) {
    if (props.name == null) throw new Error('FormComboBox requires a name prop')

    const { control } = useFormContext()

    const {
        field: { disabled, name, onBlur, onChange, ref, value },
        fieldState: { error, invalid },
    } = useController({
        control,
        defaultValue: props.value ?? props.defaultValue,
        disabled: props.isDisabled,
        name: props.name,
    })

    return (
        <ComboBox
            {...props}
            isDisabled={disabled}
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
            {(rp) => {
                return (
                    <>
                        {typeof children === 'function' ? children(rp) : children}
                        <FieldError>{error?.message}</FieldError>
                    </>
                )
            }}
        </ComboBox>
    )
}
FormComboBox.displayName = 'FormComboBox'
