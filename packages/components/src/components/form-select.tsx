import type { ComponentProps } from 'react'

import { useController, useFormContext } from 'react-hook-form'

import type { OptionsSchema } from '../types/options'

import { FieldError } from './field-error'
import { Select } from './select'

/**
 * A `FormSelect` connects a `Select` to a `Form` component using `react-hook-form`.
 */
export function FormSelect<T extends OptionsSchema<'listbox'> = OptionsSchema<'listbox'>>({
    children,
    ...props
}: ComponentProps<typeof Select<T>>) {
    if (props.name == null) throw new Error('FormSelect requires a name prop')

    const { control } = useFormContext()

    const {
        field: { disabled: isDisabled, name, onBlur, onChange, ref, value },
        fieldState: { error, invalid },
    } = useController({
        control,
        defaultValue: props.value ?? props.defaultValue,
        name: props.name,
    })

    return (
        <Select
            {...props}
            isDisabled={isDisabled}
            isInvalid={invalid}
            name={name}
            onBlur={onBlur}
            onChange={(key) => {
                onChange(key)
                props.onChange?.(key)
            }}
            ref={ref}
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
