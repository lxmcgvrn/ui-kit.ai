'use client'

import type { GroupProps as RACGroupProps } from 'react-aria-components'

import { type ForwardedRef } from 'react'
import { composeRenderProps, Group as RACGroup } from 'react-aria-components'
import { tv } from 'tailwind-variants'

import { fieldVariants } from '../../styles/field-variants'

/* -----------------------------------------------------------------------------
 * FieldGroup
 * ---------------------------------------------------------------------------*/

export interface FieldGroupProps extends RACGroupProps {
    /**
     * Whether to hide the field's border, such as when it sits inside another bordered element.
     */
    isBorderless?: boolean
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode FieldGroup} styles a row of controls as a single field, such as an input together with its buttons.
 *
 * @see https://react-aria.adobe.com/Group
 */
export function FieldGroup({ isBorderless, ref, ...props }: FieldGroupProps) {
    return (
        <RACGroup
            {...props}
            className={composeRenderProps(props.className, (className, renderProps) =>
                fieldGroupStyles({
                    ...renderProps,
                    className,
                    isBorderless,
                })
            )}
            data-field-group
            ref={ref}
        />
    )
}
FieldGroup.displayName = 'FieldGroup'

const fieldGroupStyles = tv({
    base: [
        'group relative',
        'flex items-center',
        'overflow-hidden',
        'has-data-field-group-segment:focus-visible:outline-0',
    ],
    extend: fieldVariants,
})

/* -----------------------------------------------------------------------------
 * FieldGroupSegment
 * ---------------------------------------------------------------------------*/

export interface FieldGroupSegmentProps extends Omit<RACGroupProps, 'role'> {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode FieldGroupSegment} holds one field of a {@linkcode FieldGroup} that joins several, with a line after it
 * and a focus ring of its own.
 */
export function FieldGroupSegment({ ref, ...props }: FieldGroupSegmentProps) {
    return (
        <RACGroup
            {...props}
            className={composeRenderProps(props.className, (className) =>
                fieldGroupSegmentStyles({ className })
            )}
            data-field-group-segment
            ref={ref}
            role='presentation'
        />
    )
}
FieldGroupSegment.displayName = 'FieldGroupSegment'

const fieldGroupSegmentStyles = tv({
    base: [
        'flex items-center self-stretch',
        'border-inherit not-last:border-e',
        'focus-ring-inset',
    ],
})
