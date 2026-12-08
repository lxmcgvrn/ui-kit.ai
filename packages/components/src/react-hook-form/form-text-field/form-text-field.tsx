import type { ComponentProps, ReactNode } from 'react'
import type { TextFieldRenderProps as RACTextFieldRenderProps } from 'react-aria-components'

import { composeRenderProps } from 'react-aria-components'
import { useController } from 'react-hook-form'

import { FieldError } from '../../components/field-error/field-error'
import { Input } from '../../components/input/input'
import { TextField } from '../../components/text-field/text-field'

export interface FormTextFieldProps extends Omit<ComponentProps<typeof TextField>, 'children'> {
  /** The field body. Defaults to a bare `Input`. */
  children?: ComponentProps<typeof TextField>['children']

  /** Field name in the surrounding `Form`. Required — throws when missing. */
  name?: string
}

/** A {@link TextField} bound to the surrounding `Form`. */
export function FormTextField({ children = <Input />, ...props }: FormTextFieldProps) {
  if (props.name == null) throw new Error('FormTextField requires a name prop')

  const {
    field: { disabled, name, onBlur, onChange, ref, ...field },
    fieldState: { error, invalid },
  } = useController({
    defaultValue: props.value ?? props.defaultValue,
    disabled: props.isDisabled,
    name: props.name,
  })

  return (
    <TextField
      {...props}
      isDisabled={disabled}
      isInvalid={invalid}
      name={name}
      onBlur={onBlur}
      onChange={(next) => {
        onChange(next)
        props.onChange?.(next)
      }}
      ref={ref}
      validationBehavior='aria' // Let React Hook Form handle validation instead of the browser.
      value={typeof field.value === 'string' ? field.value : ''}
    >
      {composeRenderProps<ReactNode, RACTextFieldRenderProps & { defaultChildren: ReactNode }, ReactNode>(children, (children) => (
        <>
          {children}
          <FieldError>{error?.message}</FieldError>
        </>
      ))}
    </TextField>
  )
}
FormTextField.displayName = 'FormTextField'
