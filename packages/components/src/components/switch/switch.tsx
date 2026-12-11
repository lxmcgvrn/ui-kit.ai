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
  isInvalid = false,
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
        className={composeRenderProps(className, (className) => switchContainerStyles({ className }))}
        onHoverChange={onHoverChange}
        onHoverEnd={onHoverEnd}
        onHoverStart={onHoverStart}
        render={render}
        style={style}
      >
        {textPosition === 'left' && label != null ? (
          <SwitchLabel
            description={description}
            isInvalid={isInvalid}
            label={label}
          />
        ) : null}

        <div className={trackStyles({ isInvalid })}>
          <div className={thumbStyles({ isInvalid })} />
        </div>

        {textPosition === 'right' && label != null ? (
          <SwitchLabel
            description={description}
            isInvalid={isInvalid}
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
})

const trackStyles = tv({
  base: ['flex h-4 w-7 flex-shrink-0 items-center rounded-full px-0.5', 'bg-neutral-4 transition-colors', 'group-disabled:opacity-50'],
  variants: {
    isInvalid: {
      false: 'group-selected:solid',
      true: 'bg-red-4 group-selected:solid-red',
    },
  },
})

const thumbStyles = tv({
  base: [
    'bg-neutral-11 size-3 rounded-full',
    'transition-motion',
    'group-hover:bg-neutral-12',
    'group-selected:bg-neutral-1 group-selected:translate-x-3',
  ],
  variants: {
    isInvalid: {
      true: 'bg-red-11 group-hover:bg-red-12',
    },
  },
})

function SwitchLabel({ description, isInvalid, label }: { description?: string; isInvalid: boolean; label: string }) {
  return (
    <div>
      <Label className={switchLabelStyles({ isInvalid })}>{label}</Label>
      {description != null ? <Description className={switchDescriptionStyles({ isInvalid })}>{description}</Description> : null}
    </div>
  )
}
SwitchLabel.displayName = 'SwitchLabel'

const switchLabelStyles = tv({
  base: 'text-neutral-12 mb-0 flex items-center gap-1',
  variants: {
    isInvalid: {
      true: 'text-red-12',
    },
  },
})

const switchDescriptionStyles = tv({
  base: 'last:mt-0',
  variants: {
    isInvalid: {
      true: 'text-red-11',
    },
  },
})
