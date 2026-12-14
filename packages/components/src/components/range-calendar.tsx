import type { ForwardedRef } from 'react'
import type {
    DateValue as AriaDateValue,
    RangeCalendarProps as AriaRangeCalendarProps,
} from 'react-aria-components'

import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import {
    CalendarCell as AriaCalendarCell,
    CalendarGrid as AriaCalendarGrid,
    CalendarGridBody as AriaCalendarGridBody,
    CalendarGridHeader as AriaCalendarGridHeader,
    CalendarHeaderCell as AriaCalendarHeaderCell,
    Heading as AriaHeading,
    RangeCalendar as AriaRangeCalendar,
    composeRenderProps,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { Button } from './button'

const calendarCellStyles = tv({
    base: [
        'flex size-8 items-center justify-center',
        'rounded',
        'text-hi-contrast text-sm tabular-nums',
        'cursor-pointer select-none',
        '-outline-offset-2',
        'transition-colors',
        'forced-color-adjust-none',
    ],
    compoundVariants: [
        // Square off the inner edges so the range reads as one band.
        {
            className: 'rounded-none',
            isSelected: true,
            isSelectionEnd: false,
            isSelectionStart: false,
        },
        {
            className: 'rounded-e-none',
            isSelectionEnd: false,
            isSelectionStart: true,
        },
        {
            className: 'rounded-s-none',
            isSelectionEnd: true,
            isSelectionStart: false,
        },
        // Days from adjacent months stay muted, even inside the range.
        {
            className: 'text-placeholder cursor-default bg-transparent opacity-100',
            isOutsideMonth: true,
        },
    ],
    variants: {
        isDisabled: {
            true: 'cursor-not-allowed opacity-50',
        },
        isHovered: {
            true: 'bg-tint',
        },
        isInvalid: {
            true: 'error',
        },
        isPressed: {
            true: 'bg-tint',
        },
        isSelected: {
            true: 'bg-tint',
        },
        isSelectionEnd: {
            true: 'bg-primary text-accent',
        },
        isSelectionStart: {
            true: 'bg-primary text-accent',
        },
        isToday: {
            true: 'border-field border font-semibold',
        },
        isUnavailable: {
            true: 'text-placeholder cursor-default line-through',
        },
    },
})

/**
 * A range calendar displays a grid of days in a month, and lets a user select
 * a contiguous range of dates.
 */
export function RangeCalendar<T extends AriaDateValue = AriaDateValue>({
    ref,
    ...props
}: Omit<AriaRangeCalendarProps<T>, 'children'> & {
    ref?: ForwardedRef<HTMLDivElement>
}) {
    return (
        <AriaRangeCalendar<T>
            {...props}
            className={composeRenderProps(props.className, (className) =>
                twMerge('text-hi-contrast w-fit', className)
            )}
            ref={ref}
        >
            <header className='mb-2 flex items-center gap-1'>
                <Button
                    isIcon
                    slot='previous'
                    variant='tertiary'
                >
                    <ChevronLeftIcon aria-hidden />
                </Button>
                <AriaHeading className='text-hi-contrast flex-1 text-center text-sm font-medium' />
                <Button
                    isIcon
                    slot='next'
                    variant='tertiary'
                >
                    <ChevronRightIcon aria-hidden />
                </Button>
            </header>
            <AriaCalendarGrid className='border-separate border-spacing-0'>
                <AriaCalendarGridHeader>
                    {(day) => (
                        <AriaCalendarHeaderCell className='text-lo-contrast size-8 text-xs font-medium'>
                            {day}
                        </AriaCalendarHeaderCell>
                    )}
                </AriaCalendarGridHeader>
                <AriaCalendarGridBody>
                    {(date) => (
                        <AriaCalendarCell
                            className={(renderProps) => calendarCellStyles(renderProps)}
                            date={date}
                        />
                    )}
                </AriaCalendarGridBody>
            </AriaCalendarGrid>
        </AriaRangeCalendar>
    )
}
RangeCalendar.displayName = 'RangeCalendar'
