import { composeRenderProps } from 'react-aria-components'
import { useController } from 'react-hook-form'

import type { CheckboxGroupProps } from '../../components/checkbox-group/checkbox-group'

import { CheckboxGroup } from '../../components/checkbox-group/checkbox-group'
import { FieldError } from '../../components/field-error/field-error'

export interface FormCheckboxGroupProps extends CheckboxGroupProps {
  /** Field name in the surrounding `Form`. Required — throws when missing. */
  name?: string
}

/** Connects a `CheckboxGroup` to the surrounding `Form`. */
export function FormCheckboxGroup({ children, ...props }: FormCheckboxGroupProps) {
  if (props.name == null) throw new Error('FormCheckboxGroup requires a name prop')

  const {
    field: { disabled, name, onBlur, onChange, ref, ...field },
    fieldState: { error, invalid },
  } = useController({
    defaultValue: props.value ?? props.defaultValue ?? [],
    disabled: props.isDisabled,
    name: props.name,
  })

  return (
    <CheckboxGroup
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
      value={(field.value ?? []) as string[]}
    >
      {composeRenderProps(children, (children) => (
        <>
          {children}
          <FieldError>{error?.message}</FieldError>
        </>
      ))}
    </CheckboxGroup>
  )
}
FormCheckboxGroup.displayName = 'FormCheckboxGroup'
