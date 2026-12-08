import type { ComponentProps, ReactNode } from 'react'
import type { NumberFieldRenderProps as RACNumberFieldRenderProps } from 'react-aria-components'

import { composeRenderProps } from 'react-aria-components'
import { useController } from 'react-hook-form'

import { FieldError } from '../../components/field-error/field-error'
import { Input } from '../../components/input/input'
import { NumberField } from '../../components/number-field/number-field'

export interface FormNumberFieldProps extends Omit<ComponentProps<typeof NumberField>, 'children'> {
  /** The field body. Defaults to a bare `Input`. */
  children?: ComponentProps<typeof NumberField>['children']

  /** Field name in the surrounding `Form`. Required — throws when missing. */
  name?: string
}

/** A {@link NumberField} bound to the surrounding `Form`. */
export function FormNumberField({ children = <Input />, ...props }: FormNumberFieldProps) {
  if (props.name == null) throw new Error('FormNumberField requires a name prop')

  const {
    field: { disabled, name, onBlur, onChange, ref, ...field },
    fieldState: { error, invalid },
  } = useController({
    defaultValue: props.value ?? props.defaultValue,
    disabled: props.isDisabled,
    name: props.name,
  })

  return (
    <NumberField
      {...props}
      isDisabled={disabled}
      isInvalid={invalid}
      name={name}
      onBlur={onBlur}
      onChange={(next) => {
        onChange(Number.isNaN(next) ? null : next)
        props.onChange?.(next)
      }}
      ref={ref}
      validationBehavior='aria' // Let React Hook Form handle validation instead of the browser.
      // `NaN` is how RAC's NumberField spells "empty" for a controlled value.
      value={typeof field.value === 'number' ? field.value : NaN}
    >
      {composeRenderProps<ReactNode, RACNumberFieldRenderProps & { defaultChildren: ReactNode }, ReactNode>(children, (children) => (
        <>
          {children}
          <FieldError>{error?.message}</FieldError>
        </>
      ))}
    </NumberField>
  )
}
FormNumberField.displayName = 'FormNumberField'
