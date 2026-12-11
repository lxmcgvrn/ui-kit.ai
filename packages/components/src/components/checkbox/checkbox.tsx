import type { CheckboxButtonProps as RACCheckboxButtonProps, CheckboxFieldProps as RACCheckboxFieldProps } from 'react-aria-components'

import { LucideCheck, LucideMinus } from 'lucide-react'
import { composeRenderProps, CheckboxButton as RACCheckboxButton, CheckboxField as RACCheckboxField } from 'react-aria-components'
import { tv } from 'tailwind-variants'

import { Description } from '../description/description'
import { Label } from '../label/label'

/* -------------------------------------------------------------------------------------------------
 * Checkbox
 * -----------------------------------------------------------------------------------------------*/

export type CheckboxProps = Omit<RACCheckboxFieldProps, 'children' | 'className' | 'render' | 'style'> &
  Pick<RACCheckboxButtonProps, 'className' | 'onHoverChange' | 'onHoverEnd' | 'onHoverStart' | 'render' | 'style'> &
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

/** Marks an individual item as selected. */
export function Checkbox({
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
}: CheckboxProps) {
  return (
    <RACCheckboxField
      {...props}
      className={checkboxFieldStyles()}
    >
      <RACCheckboxButton
        className={composeRenderProps(className, (className) => checkboxContainerStyles({ className }))}
        onHoverChange={onHoverChange}
        onHoverEnd={onHoverEnd}
        onHoverStart={onHoverStart}
        render={render}
        style={style}
      >
        {(renderProps) => (
          <>
            {textPosition === 'left' && label != null ? (
              <CheckboxLabel
                description={description}
                label={label}
              />
            ) : null}

            <CheckboxIndicator
              isDisabled={renderProps.isDisabled}
              isHovered={renderProps.isHovered}
              isIndeterminate={renderProps.isIndeterminate}
              isSelected={renderProps.isSelected}
            />

            {textPosition === 'right' && label != null ? (
              <CheckboxLabel
                description={description}
                label={label}
              />
            ) : null}
          </>
        )}
      </RACCheckboxButton>
    </RACCheckboxField>
  )
}
Checkbox.displayName = 'Checkbox'

const checkboxFieldStyles = tv({
  base: ['[[role=group]_&]:mb-1', '[[role=group]_&]:last-of-type:mb-2'],
})

const checkboxContainerStyles = tv({
  base: ['group -mx-1 flex items-center gap-3 rounded-sm px-1', 'hover:cursor-pointer disabled:cursor-not-allowed', 'invalid:error'],
})

function CheckboxLabel({ description, label }: { description?: string; label: string }) {
  return (
    <div>
      <Label className='text-hi-contrast mb-0 flex items-center gap-1'>{label}</Label>
      {description != null ? <Description className='last:mt-0'>{description}</Description> : null}
    </div>
  )
}
CheckboxLabel.displayName = 'CheckboxLabel'

/* -------------------------------------------------------------------------------------------------
 * Checkbox indicator
 * -----------------------------------------------------------------------------------------------*/

export interface CheckboxIndicatorProps {
  className?: string
  isDisabled?: boolean
  isHovered?: boolean
  isIndeterminate?: boolean
  isSelected?: boolean
}

/** The box alone, with no input, for controls that show selection as a checkbox. */
export function CheckboxIndicator({
  className,
  isDisabled = false,
  isHovered = false,
  isIndeterminate = false,
  isSelected = false,
}: CheckboxIndicatorProps) {
  return (
    <div
      aria-hidden
      className={boxStyles({ className })}
      data-disabled={isDisabled || undefined}
      data-hovered={isHovered || undefined}
      data-indeterminate={isIndeterminate || undefined}
      data-selected={isSelected || undefined}
    >
      {isIndeterminate ? <LucideMinus className={iconStyles()} /> : <LucideCheck className={iconStyles()} />}
    </div>
  )
}
CheckboxIndicator.displayName = 'CheckboxIndicator'

const boxStyles = tv({
  base: [
    'group/box flex size-4 flex-shrink-0 items-center justify-center rounded-sm',
    'bg-base border-field border transition-colors',
    'data-hovered:bg-tint data-hovered:border-field-hover',
    'data-selected:solid data-indeterminate:solid',
    'data-disabled:opacity-50',
  ],
})

const iconStyles = tv({
  base: [
    'size-3 stroke-transparent transition-colors',
    'group-hover/row:stroke-(--theme-default-text-lo-contrast) group-data-hovered/box:stroke-(--theme-default-text-lo-contrast)',
    'group-data-indeterminate/box:stroke-(--theme-default-text-accent) group-data-selected/box:stroke-(--theme-default-text-accent)',
  ],
})
