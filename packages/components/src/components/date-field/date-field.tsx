import type { ForwardedRef, ReactNode } from 'react'
import type {
  DateFieldProps as RACDateFieldProps,
  DateFieldRenderProps as RACDateFieldRenderProps,
  DateInputProps as RACDateInputProps,
  DateSegmentProps as RACDateSegmentProps,
  DateValue as RACDateValue,
} from 'react-aria-components'

import { useContext, useMemo } from 'react'
import {
  composeRenderProps,
  ButtonContext as RACButtonContext,
  DateField as RACDateField,
  DateFieldStateContext as RACDateFieldStateContext,
  DateInput as RACDateInput,
  DateSegment as RACDateSegment,
  DEFAULT_SLOT as RACDEFAULT_SLOT,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { fieldVariants } from '../../styles/field-variants'

/* -------------------------------------------------------------------------------------------------
 * Date field
 * -----------------------------------------------------------------------------------------------*/

export interface DateFieldProps<T extends RACDateValue = RACDateValue> extends RACDateFieldProps<T> {
  ref?: ForwardedRef<HTMLDivElement>
}

/** A date input the user edits segment by segment with the keyboard. */
export function DateField<T extends RACDateValue = RACDateValue>({ children = <DateInput />, ref, ...props }: DateFieldProps<T>) {
  return (
    <RACDateField<T>
      {...props}
      className={composeRenderProps(props.className, (className) => twMerge('group relative w-full', className))}
      ref={ref}
    >
      {composeRenderProps<ReactNode, RACDateFieldRenderProps & { defaultChildren: ReactNode }, ReactNode>(children, (children) => (
        <DateFieldButtons isDisabled={props.isDisabled === true || props.isReadOnly === true}>{children}</DateFieldButtons>
      ))}
    </RACDateField>
  )
}
DateField.displayName = 'DateField'

interface DateFieldButtonsProps {
  children: ReactNode
  isDisabled: boolean
}

/** Hands the composed buttons their slot props. */
function DateFieldButtons({ children, isDisabled }: DateFieldButtonsProps) {
  return <RACButtonContext.Provider value={useDateFieldButtons(isDisabled)}>{children}</RACButtonContext.Provider>
}
DateFieldButtons.displayName = 'DateFieldButtons'

/** Slot props for the `FieldButtonClear` a caller composes in. */
function useDateFieldButtons(isDisabled: boolean) {
  const state = useContext(RACDateFieldStateContext)
  const isEmpty = state?.value == null

  return useMemo(
    () => ({
      slots: {
        clear: {
          'data-empty': isEmpty || undefined,
          isDisabled: isEmpty || isDisabled,
          onPress: () => state?.setValue(null),
        },
        [RACDEFAULT_SLOT]: {},
      },
    }),
    [isDisabled, isEmpty, state]
  )
}

/* -------------------------------------------------------------------------------------------------
 * Date input
 * -----------------------------------------------------------------------------------------------*/

export interface DateInputProps extends Omit<RACDateInputProps, 'children'> {
  /** Renders each segment. Defaults to a `DateSegment`. */
  children?: RACDateInputProps['children']

  /** When `true`, DateInput renders without its border and background. */
  isBorderless?: boolean
  ref?: ForwardedRef<HTMLDivElement>
}

/** Groups the editable segments of a date or time field into one field. */
export function DateInput({ children = renderDateSegment, isBorderless, ref, ...props }: DateInputProps) {
  return (
    <RACDateInput
      {...props}
      className={composeRenderProps(props.className, (className, { isInvalid }) => dateInputStyles({ className, isBorderless, isInvalid }))}
      data-variant-borderless={isBorderless}
      ref={ref}
    >
      {children}
    </RACDateInput>
  )
}
DateInput.displayName = 'DateInput'

function renderDateSegment(segment: RACDateSegmentProps['segment']) {
  return <DateSegment segment={segment} />
}

const dateInputStyles = tv({
  base: 'flex w-full items-center px-3 text-sm whitespace-nowrap',
  extend: fieldVariants,
})

/* -------------------------------------------------------------------------------------------------
 * Date segment
 * -----------------------------------------------------------------------------------------------*/

export interface DateSegmentProps extends RACDateSegmentProps {
  ref?: ForwardedRef<HTMLDivElement>
}

/** A single unit of a date or time, editable by typing or arrow keys. */
export function DateSegment(props: DateSegmentProps) {
  return (
    <RACDateSegment
      {...props}
      className={composeRenderProps(props.className, (className) => dateSegmentStyles({ className }))}
    />
  )
}
DateSegment.displayName = 'DateSegment'

const dateSegmentStyles = tv({
  base: [
    'rounded-sm px-0.5 tabular-nums caret-transparent forced-color-adjust-none',
    'type-literal:text-neutral-10 type-literal:px-0',
    'placeholder-shown:text-neutral-10 disabled:text-neutral-10',
    'focus:bg-neutral-12 focus:text-neutral-1',
    'invalid:focus:bg-red-12 invalid:focus:text-red-1',
  ],
})
