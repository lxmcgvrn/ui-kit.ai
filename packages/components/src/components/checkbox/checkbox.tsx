'use client'

import type { CheckboxProps as AriaCheckboxProps } from 'react-aria-components'

import { Check as IconCheck, Minus as IconMinus } from 'lucide-react'
import React from 'react'
import { Checkbox as AriaCheckbox, composeRenderProps } from 'react-aria-components'
import { tv } from 'tailwind-variants'

import type { CheckboxGroup } from '../checkbox-group/checkbox-group'

import { Description } from '../description/description'
import { Label } from '../label/label'

// A union, as only a checkbox with a label can place its text.
export type CheckboxProps = LabelledCheckboxProps | UnlabelledCheckboxProps

export interface LabelledCheckboxProps extends Omit<AriaCheckboxProps, 'children'> {
    /**
     * More detail, shown below the label.
     */
    description?: string
    /**
     * The text shown next to the checkbox.
     */
    label: string
    /**
     * Which side of the checkbox the label is on.
     */
    textPosition?: 'left' | 'right'
}

export interface UnlabelledCheckboxProps extends Omit<AriaCheckboxProps, 'children'> {
    /**
     * More detail, shown below the label.
     */
    description?: never
    /**
     * The text shown next to the checkbox.
     */
    label?: never
    /**
     * Which side of the checkbox the label is on.
     */
    textPosition?: never
}

const checkboxContainerStyles = tv({
    base: [
        'flex gap-3',
        'items-center',
        '-mx-1 px-1',
        'rounded-sm transition',
        'group',
        '[[role=group]_&]:mb-1',
        '[[role=group]_&]:last-of-type:mb-2',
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
 * {@linkcode Checkbox} lets a user turn a single option on or off, on its own or as one of a {@linkcode CheckboxGroup}.
 *
 * @see https://react-aria.adobe.com/Checkbox
 */
export function Checkbox({ description, label, textPosition = 'right', ...props }: CheckboxProps) {
    return (
        // eslint-disable-next-line @typescript-eslint/no-deprecated -- its replacement changes our API: see #476
        <AriaCheckbox
            {...props}
            className={composeRenderProps(props.className, (className, renderProps) =>
                checkboxContainerStyles({
                    ...renderProps,
                    className,
                })
            )}
        >
            {(renderProps) => (
                <>
                    {textPosition === 'left' && label != null ? (
                        <CheckboxLabel
                            description={description}
                            label={label}
                        />
                    ) : null}

                    <div className={boxStyles()}>
                        {renderProps.isIndeterminate ? (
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

                    {textPosition === 'right' && label != null ? (
                        <CheckboxLabel
                            description={description}
                            label={label}
                        />
                    ) : null}
                </>
            )}
        </AriaCheckbox>
    )
}
Checkbox.displayName = 'Checkbox'

function CheckboxLabel({ description, label }: { description?: string; label: string }) {
    return (
        <div>
            <Label className='text-hi-contrast mb-0 flex items-center gap-1'>{label}</Label>
            {description != null ? (
                <Description className='!mt-0'>{description}</Description>
            ) : null}
        </div>
    )
}
CheckboxLabel.displayName = 'CheckboxLabel'
