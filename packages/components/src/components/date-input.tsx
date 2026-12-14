import type { ForwardedRef } from 'react'
import type { DateInputProps as AriaDateInputProps } from 'react-aria-components'

import {
    DateInput as AriaDateInput,
    DateSegment as AriaDateSegment,
    composeRenderProps,
} from 'react-aria-components'
import { tv } from 'tailwind-variants'

import { fieldVariants } from '../styles/field-variants'

const dateInputStyles = tv({
    base: ['flex items-center', 'px-3', 'text-sm whitespace-nowrap', 'w-full', 'cursor-text'],
    extend: fieldVariants,
    variants: {
        isBorderless: {
            // The surrounding field group shows the focus ring instead.
            true: '!outline-0',
        },
    },
})

const dateSegmentStyles = tv({
    base: [
        'rounded-sm px-0.5',
        'tabular-nums caret-transparent',
        '!outline-0 forced-color-adjust-none',
        'type-literal:px-0 type-literal:text-placeholder',
        'placeholder-shown:text-placeholder',
        'disabled:text-placeholder',
        'focus:bg-primary focus:text-accent',
    ],
})

/**
 * A date input renders the editable segments (day, month, year) of a date.
 * Render it inside a date field or date picker, which provides the value.
 */
export function DateInput({
    isBorderless,
    ref,
    ...props
}: Omit<AriaDateInputProps, 'children'> & {
    isBorderless?: boolean
    ref?: ForwardedRef<HTMLDivElement>
}) {
    return (
        <AriaDateInput
            {...props}
            className={composeRenderProps(props.className, (className, renderProps) =>
                dateInputStyles({
                    ...renderProps,
                    className,
                    isBorderless,
                })
            )}
            data-variant-borderless={isBorderless}
            ref={ref}
        >
            {(segment) => (
                <AriaDateSegment
                    className={dateSegmentStyles()}
                    segment={segment}
                />
            )}
        </AriaDateInput>
    )
}
DateInput.displayName = 'DateInput'
