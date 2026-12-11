import type { SwitchButtonProps as RACSwitchButtonProps, SwitchFieldProps as RACSwitchFieldProps } from 'react-aria-components'

import { composeRenderProps, SwitchButton as RACSwitchButton, SwitchField as RACSwitchField } from 'react-aria-components'
import { tv } from 'tailwind-variants'

import { Description } from '../description/description'
import { Label } from '../label/label'

export type SwitchProps = Omit<
  RACSwitchFieldProps,
  'children' | 'className' | 'isInvalid' | 'isRequired' | 'render' | 'style' | 'validate' | 'validationBehavior'
> &
  Pick<RACSwitchButtonProps, 'className' | 'onHoverChange' | 'onHoverEnd' | 'onHoverStart' | 'render' | 'style'> & {
    /** Applies the error styling. Skips validation and `aria-invalid`. */
    isInvalid?: boolean
  } & (
    | {
        description?: string
        label: string
        textPosition?: 'left' | 'right'
      }
    | {
        description?: string
        label?: never
        textPosition?: never
      }
  )

/** Toggles a single value on or off. */
export function Switch({
  className,
  description,
  isInvalid,
  label,
  onHoverChange,
  onHoverEnd,
  onHoverStart,
  render,
  style,
  textPosition = 'right',
  ...props
}: SwitchProps) {
  return (
    <RACSwitchField {...props}>
      <RACSwitchButton
        className={composeRenderProps(className, (className) => switchContainerStyles({ className, isInvalid }))}
        onHoverChange={onHoverChange}
        onHoverEnd={onHoverEnd}
        onHoverStart={onHoverStart}
        render={render}
        style={style}
      >
        {textPosition === 'left' && label != null ? (
          <SwitchLabel
            description={description}
            label={label}
          />
        ) : null}

        <div className={trackStyles()}>
          <div className={thumbStyles()} />
        </div>

        {textPosition === 'right' && label != null ? (
          <SwitchLabel
            description={description}
            label={label}
          />
        ) : null}
      </RACSwitchButton>
    </RACSwitchField>
  )
}
Switch.displayName = 'Switch'

const switchContainerStyles = tv({
  base: ['group -mx-1 flex items-center gap-3 rounded-sm px-1', 'hover:cursor-pointer disabled:cursor-not-allowed'],
  variants: {
    isInvalid: {
      true: 'error',
    },
  },
})

const trackStyles = tv({
  base: [
    'flex h-4 w-7 flex-shrink-0 items-center rounded-full px-0.5',
    'bg-tint transition-colors',
    'group-selected:solid',
    'group-disabled:opacity-50',
  ],
})

const thumbStyles = tv({
  base: [
    'size-3 rounded-full bg-(--theme-default-text-lo-contrast)',
    'transition-motion',
    'group-hover:bg-primary',
    'group-selected:bg-(--theme-default-text-accent) group-selected:translate-x-3',
  ],
})

function SwitchLabel({ description, label }: { description?: string; label: string }) {
  return (
    <div>
      <Label className='text-hi-contrast mb-0 flex items-center gap-1'>{label}</Label>
      {description != null ? <Description className='last:mt-0'>{description}</Description> : null}
    </div>
  )
}
SwitchLabel.displayName = 'SwitchLabel'
