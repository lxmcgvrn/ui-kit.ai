import type { ComponentProps } from 'react'

import { useController, useFormContext } from 'react-hook-form'

import { FieldError } from './field-error'
import { Input } from './input'
import { NumberField } from './number-field'

/**
 * A form number field connects a `<NumberField />` to a `<Form />` component using
 * `react-hook-form`. An empty field submits `null`.
 */
export function FormNumberField({
    children = <Input />,
    ...props
}: Omit<ComponentProps<typeof NumberField>, 'children'> & {
    children?: ComponentProps<typeof NumberField>['children']
}) {
    if (props.name == null) throw new Error('FormNumberField requires a name prop')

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
        <NumberField
            {...props}
            isDisabled={isDisabled}
            isInvalid={invalid}
            name={name}
            onBlur={onBlur}
            onChange={(v) => {
                onChange(Number.isNaN(v) ? null : v)
                props.onChange?.(v)
            }}
            ref={ref}
            validationBehavior='aria' // Let React Hook Form handle validation instead of the browser.
            value={typeof value === 'number' ? value : NaN} // NaN is how NumberField spells empty.
        >
            {(renderProps) => {
                return (
                    <>
                        {typeof children === 'function' ? children(renderProps) : children}
                        <FieldError>{error?.message}</FieldError>
                    </>
                )
            }}
        </NumberField>
    )
}
FormNumberField.displayName = 'FormNumberField'
