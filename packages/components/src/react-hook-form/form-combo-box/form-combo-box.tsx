import type { ComponentProps } from 'react'
import type { Key as RACKey } from 'react-aria-components'

import { composeRenderProps } from 'react-aria-components'
import { useController, useFormContext } from 'react-hook-form'

import { ComboBox } from '../../components/combo-box/combo-box'
import { FieldError } from '../../components/field-error/field-error'

export interface FormComboBoxProps<T extends object = object> extends ComponentProps<typeof ComboBox<T>> {
  /** Field name in the surrounding `Form`. Required — throws when missing. */
  name?: string
}

/** Connects a `ComboBox` to the surrounding `Form`. */
export function FormComboBox<T extends object = object>({ children, ...props }: FormComboBoxProps<T>) {
  if (props.name == null) throw new Error('FormComboBox requires a name prop')

  const { control } = useFormContext()

  const { field, fieldState } = useController({
    control,
    defaultValue: props.value ?? props.defaultValue,
    disabled: props.isDisabled,
    name: props.name,
  })

  const { disabled, name, onBlur, onChange, ref } = field
  const { error, invalid } = fieldState
  const value = (field.value ?? null) as null | RACKey

  return (
    <ComboBox
      {...props}
      isDisabled={disabled}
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
    </ComboBox>
  )
}
FormComboBox.displayName = 'FormComboBox'
