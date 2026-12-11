import type { ForwardedRef } from 'react'
import type {
  RadioButtonProps as RACRadioButtonProps,
  RadioFieldProps as RACRadioFieldProps,
  RadioGroupProps as RACRadioGroupProps,
} from 'react-aria-components'

import {
  composeRenderProps,
  RadioButton as RACRadioButton,
  RadioField as RACRadioField,
  RadioGroup as RACRadioGroup,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { Description } from '../description/description'
import { Label } from '../label/label'

/* -------------------------------------------------------------------------------------------------
 * Radio group
 * -----------------------------------------------------------------------------------------------*/

export interface RadioGroupProps extends RACRadioGroupProps {
  ref?: ForwardedRef<HTMLDivElement>
}

/** Lets a user pick a single option from a list. */
export function RadioGroup({ ref, ...props }: RadioGroupProps) {
  return (
    <RACRadioGroup
      {...props}
      className={composeRenderProps(props.className, (className) => twMerge('group', className))}
      ref={ref}
    />
  )
}
RadioGroup.displayName = 'RadioGroup'

/* -------------------------------------------------------------------------------------------------
 * Radio
 * -----------------------------------------------------------------------------------------------*/

export type RadioProps = Omit<RACRadioFieldProps, 'children' | 'className' | 'render' | 'style'> &
  Pick<RACRadioButtonProps, 'className' | 'onHoverChange' | 'onHoverEnd' | 'onHoverStart' | 'render' | 'style'> &
  (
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

/** A single option within a {@link RadioGroup}. */
export function Radio({
  className,
  description,
  label,
  onHoverChange,
  onHoverEnd,
  onHoverStart,
  render,
  style,
  textPosition = 'right',
  ...props
}: RadioProps) {
  return (
    <RACRadioField
      {...props}
      className={radioFieldStyles()}
    >
      <RACRadioButton
        className={composeRenderProps(className, (className) => radioContainerStyles({ className }))}
        onHoverChange={onHoverChange}
        onHoverEnd={onHoverEnd}
        onHoverStart={onHoverStart}
        render={render}
        style={style}
      >
        {({ isInvalid }) => (
          <>
            {textPosition === 'left' && label != null ? (
              <RadioLabel
                description={description}
                label={label}
              />
            ) : null}

            <div className={circleStyles({ isInvalid })}>
              <div className={dotStyles({ isInvalid })} />
            </div>

            {textPosition === 'right' && label != null ? (
              <RadioLabel
                description={description}
                label={label}
              />
            ) : null}
          </>
        )}
      </RACRadioButton>
    </RACRadioField>
  )
}
Radio.displayName = 'Radio'

const radioFieldStyles = tv({
  base: ['[[role=radiogroup]_&]:mb-1', '[[role=radiogroup]_&]:last-of-type:mb-2'],
})

const radioContainerStyles = tv({
  base: ['group -mx-1 flex items-center gap-3 rounded-sm px-1', 'hover:cursor-pointer disabled:cursor-not-allowed'],
})

const circleStyles = tv({
  base: [
    'flex size-4 flex-shrink-0 items-center justify-center rounded-full',
    'bg-neutral-4 border-neutral-a5 border transition-colors',
    'group-hover:bg-neutral-5 group-hover:border-neutral-a6',
    'group-disabled:opacity-50',
  ],
  variants: {
    isInvalid: {
      false: 'group-selected:solid',
      true: ['bg-red-4 border-red-a5', 'group-hover:bg-red-5 group-hover:border-red-a6', 'group-selected:solid-red'],
    },
  },
})

const dotStyles = tv({
  base: ['size-1.5 rounded-full bg-transparent transition-colors', 'group-hover:bg-neutral-11 group-selected:bg-neutral-1'],
  variants: {
    isInvalid: {
      true: 'group-hover:bg-red-11',
    },
  },
})

function RadioLabel({ description, label }: { description?: string; label: string }) {
  return (
    <div>
      <Label className='text-neutral-12 group-invalid:text-red-12 mb-0 flex items-center gap-1'>{label}</Label>
      {description != null ? <Description className='last:mt-0'>{description}</Description> : null}
    </div>
  )
}
RadioLabel.displayName = 'RadioLabel'
