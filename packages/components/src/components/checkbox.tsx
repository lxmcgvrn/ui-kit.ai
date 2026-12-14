import type {
    CheckboxButtonProps as AriaCheckboxButtonProps,
    CheckboxFieldProps as AriaCheckboxFieldProps,
} from 'react-aria-components'

import { Check as IconCheck, Minus as IconMinus } from 'lucide-react'
import React from 'react'
import {
    CheckboxButton as AriaCheckboxButton,
    CheckboxField as AriaCheckboxField,
    composeRenderProps,
} from 'react-aria-components'
import { tv } from 'tailwind-variants'

export type CheckboxButtonProps = AriaCheckboxButtonProps
export type CheckboxFieldProps = AriaCheckboxFieldProps

const fieldStyles = tv({
    base: [
        'group flex flex-col',
        '[[role=group]_&]:mb-1',
        '[[role=group]_&]:last-of-type:mb-2',
        // Line descriptions and errors up with the label text.
        '[&>[slot=description]]:ms-7 [&>[slot=description]]:mt-0',
        '[&>[slot=errorMessage]]:ms-7',
    ],
})

const buttonStyles = tv({
    base: [
        'flex gap-3',
        'items-center',
        '-mx-1 px-1',
        'rounded-sm transition',
        'group',
        'text-hi-contrast text-sm font-medium',
        'hover:cursor-pointer disabled:cursor-not-allowed',
        'invalid:error',
    ],
})

const boxStyles = tv({
    base: [
        'bg-base',
        'border-field border',
        'size-4',
        'transition-colors',
        'flex flex-shrink-0 items-center justify-center',
        'rounded-sm',
        // disabled
        'group-disabled:opacity-50',
        // hover
        'group-hover:bg-tint',
        'group-hover:border-field-hover',
        // selected
        'group-selected:bg-primary',
        'group-selected:group-hover:bg-primary',
        'group-selected:border-accent',
        'group-selected:group-hover:border-accent',
        // indeterminate
        'group-indeterminate:bg-primary',
        'group-indeterminate:group-hover:bg-primary',
        'group-indeterminate:border-accent',
        'group-indeterminate:group-hover:border-accent',
    ],
})

const iconStyles = tv({
    base: [
        'size-3',
        'transition-colors',
        'stroke-transparent',
        // hover
        'group-hover:stroke-[var(--theme-default-text-lo-contrast)]',
        'group-hover/row:stroke-[var(--theme-default-text-lo-contrast)]',
        'group-selected:stroke-[var(--theme-default-text-accent)]',
        'group-indeterminate:stroke-[var(--theme-default-text-accent)]',
    ],
})

/**
 * A checkbox field holds a checkbox's state, its button, and any
 * description or error.
 */
export function CheckboxField(props: CheckboxFieldProps) {
    return (
        <AriaCheckboxField
            {...props}
            className={composeRenderProps(props.className, (className, renderProps) =>
                fieldStyles({ ...renderProps, className })
            )}
        />
    )
}
CheckboxField.displayName = 'CheckboxField'

/**
 * A checkbox button is the clickable box and label of a checkbox. Its
 * children are the label.
 */
export function CheckboxButton(props: CheckboxButtonProps) {
    return (
        <AriaCheckboxButton
            {...props}
            className={composeRenderProps(props.className, (className, renderProps) =>
                buttonStyles({ ...renderProps, className })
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
        </AriaCheckboxButton>
    )
}
CheckboxButton.displayName = 'CheckboxButton'
