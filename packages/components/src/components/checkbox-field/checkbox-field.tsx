'use client'

import type { ForwardedRef } from 'react'
import type {
    CheckboxButtonProps as RACCheckboxButtonProps,
    CheckboxFieldProps as RACCheckboxFieldProps,
} from 'react-aria-components'

import { IconCheck, IconMinus } from '@tabler/icons-react'
import {
    composeRenderProps,
    CheckboxButton as RACCheckboxButton,
    CheckboxField as RACCheckboxField,
} from 'react-aria-components'
import { tv } from 'tailwind-variants'

import type { CheckboxGroup } from '../checkbox-group/checkbox-group'

/* -----------------------------------------------------------------------------
 * CheckboxField
 * ---------------------------------------------------------------------------*/

export interface CheckboxFieldProps extends RACCheckboxFieldProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode CheckboxField} lets a user turn an option on or off, on its own or as one of a {@linkcode CheckboxGroup}.
 *
 * @see https://react-aria.adobe.com/Checkbox
 */
export function CheckboxField(props: CheckboxFieldProps) {
    return (
        <RACCheckboxField
            {...props}
            className={composeRenderProps(props.className, (className) =>
                fieldStyles({ className })
            )}
        />
    )
}
CheckboxField.displayName = 'CheckboxField'

const fieldStyles = tv({
    base: [
        'group flex flex-col',
        'in-[[role=group]]:mb-1',
        'in-[[role=group]]:last-of-type:mb-2',
        // Line the description and error up with the label.
        '*:[[slot]]:ms-7',
        '*:[[slot=description]]:mt-0!',
    ],
})

/* -----------------------------------------------------------------------------
 * CheckboxButton
 * ---------------------------------------------------------------------------*/

export interface CheckboxButtonProps extends RACCheckboxButtonProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLLabelElement>
}

/**
 * {@linkcode CheckboxButton} is the box of a {@linkcode CheckboxField}, with its children as the label.
 */
export function CheckboxButton(props: CheckboxButtonProps) {
    return (
        <RACCheckboxButton
            {...props}
            className={composeRenderProps(props.className, (className) =>
                buttonStyles({ className })
            )}
        >
            {composeRenderProps(props.children, (children, { isIndeterminate }) => (
                <>
                    <div className={boxStyles()}>
                        {isIndeterminate ? (
                            <IconMinus
                                aria-hidden
                                className={iconStyles()}
                            />
                        ) : (
                            <IconCheck
                                aria-hidden
                                className={iconStyles()}
                            />
                        )}
                    </div>
                    {children}
                </>
            ))}
        </RACCheckboxButton>
    )
}
CheckboxButton.displayName = 'CheckboxButton'

const buttonStyles = tv({
    base: [
        'flex gap-3',
        'items-center',
        '-mx-1 px-1',
        'focus-ring rounded-sm transition',
        'group',
        'text-hi-contrast text-sm font-medium',
        'hover:cursor-pointer',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'invalid:error',
    ],
})

const boxStyles = tv({
    base: [
        'bg-base',
        'border-md-contrast border',
        'size-4',
        'transition-colors',
        'flex shrink-0 items-center justify-center',
        'rounded-sm',
        // hover
        'group-hover:bg-tint-lo-contrast',
        'group-hover:border-hi-contrast',
        // selected
        'group-selected:bg-primary',
        'group-selected:group-hover:bg-primary',
        // indeterminate
        'group-indeterminate:bg-primary',
        'group-indeterminate:group-hover:bg-primary',
    ],
})

const iconStyles = tv({
    base: [
        'size-3',
        'transition-colors',
        'stroke-transparent',
        // hover
        'group-hover:stroke-(--theme-default-text-lo-contrast)',
        'group-hover/row:stroke-(--theme-default-text-lo-contrast)',
        'group-selected:stroke-(--theme-default-text-accent)',
        'group-indeterminate:stroke-(--theme-default-text-accent)',
    ],
})
