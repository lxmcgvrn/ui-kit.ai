import type { ComponentProps } from 'react'
import type { Key as RACKey } from 'react-aria-components'

import { composeRenderProps } from 'react-aria-components'
import { useController, useFormContext } from 'react-hook-form'

import { FieldError } from '../../components/field-error/field-error'
import { Select } from '../../components/select/select'

export interface FormSelectProps<T extends object = object> extends ComponentProps<typeof Select<T>> {
  /** Field name in the surrounding `Form`. Required — throws when missing. */
  name?: string
}

/** Connects a `Select` to the surrounding `Form`. */
export function FormSelect<T extends object = object>({ children, ...props }: FormSelectProps<T>) {
  if (props.name == null) throw new Error('FormSelect requires a name prop')

  const { control } = useFormContext()

  const { field, fieldState } = useController({
    control,
    defaultValue: props.value ?? props.defaultValue,
    name: props.name,
  })

  const { disabled: isDisabled, name, onBlur, onChange, ref } = field
  const { error, invalid } = fieldState
  const value = (field.value ?? null) as null | RACKey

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
      value={value}
    >
      {composeRenderProps(children, (children) => (
        <>
          {children}
          <FieldError>{error?.message}</FieldError>
        </>
      ))}
    </Select>
  )
}
FormSelect.displayName = 'FormSelect'
