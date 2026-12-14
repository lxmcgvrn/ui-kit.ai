import type { ComponentProps, ForwardedRef } from 'react'
import type { NumberFieldProps as AriaNumberFieldProps } from 'react-aria-components'

import { MinusIcon, PlusIcon } from 'lucide-react'
import { NumberField as AriaNumberField } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

import { FieldButton } from './field-button'
import { Input } from './input'

/**
 * NumberFields let users enter a number, and step it up or down. The value is
 * formatted and parsed with `formatOptions`, e.g. as a currency or percentage.
 */
export function NumberField({
    children = <Input />,
    ref,
    ...props
}: AriaNumberFieldProps & {
    ref?: ForwardedRef<HTMLDivElement>
}) {
    return (
        <AriaNumberField
            {...props}
            className={(rp) =>
                twMerge(
                    'group invalid:error relative w-full',
                    typeof props.className === 'function' ? props.className(rp) : props.className
                )
            }
            ref={ref}
        >
            {children}
        </AriaNumberField>
    )
}
NumberField.displayName = 'NumberField'

/**
 * A `FieldButton` that steps the number field value down.
 */
export function NumberFieldDecrementButton(
    props: Omit<ComponentProps<typeof FieldButton>, 'children' | 'slot'>
) {
    return (
        <FieldButton
            {...props}
            slot='decrement'
        >
            <MinusIcon aria-hidden />
        </FieldButton>
    )
}
NumberFieldDecrementButton.displayName = 'NumberFieldDecrementButton'

/**
 * A `FieldButton` that steps the number field value up.
 */
export function NumberFieldIncrementButton(
    props: Omit<ComponentProps<typeof FieldButton>, 'children' | 'slot'>
) {
    return (
        <FieldButton
            {...props}
            slot='increment'
        >
            <PlusIcon aria-hidden />
        </FieldButton>
    )
}
NumberFieldIncrementButton.displayName = 'NumberFieldIncrementButton'
