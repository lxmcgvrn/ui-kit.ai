import { composeRenderProps } from 'react-aria-components'
import { useController } from 'react-hook-form'

import type { RadioGroupProps } from '../../components/radio-group/radio-group'

import { FieldError } from '../../components/field-error/field-error'
import { RadioGroup } from '../../components/radio-group/radio-group'

export interface FormRadioGroupProps extends RadioGroupProps {
  /** Field name in the surrounding `Form`. Required — throws when missing. */
  name?: string
}

/** Connects a `RadioGroup` to the surrounding `Form`. */
export function FormRadioGroup({ children, ...props }: FormRadioGroupProps) {
  if (props.name == null) throw new Error('FormRadioGroup requires a name prop')

  const {
    field: { disabled, name, onBlur, onChange, ref, ...field },
    fieldState: { error, invalid },
  } = useController({
    defaultValue: props.value ?? props.defaultValue ?? null,
    disabled: props.isDisabled,
    name: props.name,
  })

  return (
    <RadioGroup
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
      value={(field.value ?? null) as null | string}
    >
      {composeRenderProps(children, (children) => (
        <>
          {children}
          <FieldError>{error?.message}</FieldError>
        </>
      ))}
    </RadioGroup>
  )
}
FormRadioGroup.displayName = 'FormRadioGroup'
