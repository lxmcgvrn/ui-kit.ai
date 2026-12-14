import type { ComponentProps, ForwardedRef } from 'react'
import type {
    DateRangePickerProps as AriaDateRangePickerProps,
    DateValue as AriaDateValue,
} from 'react-aria-components'

import { CalendarIcon } from 'lucide-react'
import { DateRangePicker as AriaDateRangePicker } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

import { DateInput } from './date-input'
import { FieldButton } from './field-button'
import { FieldGroup } from './field-group'
import { Popover, PopoverDialog } from './popover'
import { RangeCalendar } from './range-calendar'

export type DateRangePickerProps<T extends AriaDateValue = AriaDateValue> =
    AriaDateRangePickerProps<T> & {
        /**
         * The field and its Label, Description or FieldError. Defaults to a
         * DateRangePickerInput on its own.
         *
         * **Note**: Passing children replaces the default, so when you pass a
         * Label, pass a DateRangePickerInput alongside it.
         */
        children?: AriaDateRangePickerProps<T>['children']
        ref?: ForwardedRef<HTMLDivElement>
    }

/**
 * A date range picker lets a user enter a start and end date by typing, or by
 * picking both from a calendar in a popover.
 */
export function DateRangePicker<T extends AriaDateValue = AriaDateValue>({
    children = <DateRangePickerInput />,
    ref,
    ...props
}: DateRangePickerProps<T>) {
    return (
        <AriaDateRangePicker<T>
            {...props}
            className={(rp) =>
                twMerge(
                    'group invalid:error relative w-full !outline-0',
                    typeof props.className === 'function' ? props.className(rp) : props.className
                )
            }
            ref={ref}
        >
            {(rp) => (
                <>
                    {typeof children === 'function' ? children(rp) : children}
                    <Popover>
                        <PopoverDialog>
                            <RangeCalendar />
                        </PopoverDialog>
                    </Popover>
                </>
            )}
        </AriaDateRangePicker>
    )
}
DateRangePicker.displayName = 'DateRangePicker'

/**
 * The field of a DateRangePicker: the start and end dates, and a button that
 * opens the calendar.
 */
export function DateRangePickerInput(props: Omit<ComponentProps<typeof FieldGroup>, 'children'>) {
    return (
        <FieldGroup {...props}>
            <DateInput
                className='w-auto pr-0'
                isBorderless
                slot='start'
            />
            <span
                aria-hidden
                className='text-placeholder px-1 text-sm'
            >
                –
            </span>
            <DateInput
                className='flex-1 pl-0'
                isBorderless
                slot='end'
            />
            {/* The only way to the calendar, so it takes a tab stop. */}
            <FieldButton excludeFromTabOrder={false}>
                <CalendarIcon aria-hidden />
            </FieldButton>
        </FieldGroup>
    )
}
DateRangePickerInput.displayName = 'DateRangePickerInput'
