import { useController } from 'react-hook-form'

import type { SwitchProps } from '../../components/switch/switch'

import { Switch } from '../../components/switch/switch'

export type FormSwitchProps = {
  /** Field name in the surrounding `Form`. Required — throws when missing. */
  name?: string
} & SwitchProps

/** Connects a `Switch` to the surrounding `Form` as a boolean field. */
export function FormSwitch(props: FormSwitchProps) {
  if (props.name == null) throw new Error('FormSwitch requires a name prop')

  const {
    field: { disabled, name, onBlur, onChange, ...field },
    fieldState: { invalid },
  } = useController({
    defaultValue: props.isSelected ?? props.defaultSelected ?? false,
    disabled: props.isDisabled,
    name: props.name,
  })

  return (
    <Switch
      {...props}
      isDisabled={disabled}
      isInvalid={invalid}
      isSelected={field.value === true}
      name={name}
      onBlur={onBlur}
      onChange={(isSelected) => {
        onChange(isSelected)
        props.onChange?.(isSelected)
      }}
    />
  )
}
FormSwitch.displayName = 'FormSwitch'
