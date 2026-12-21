'use client'

import type { GroupProps as RACGroupProps } from 'react-aria-components'

import { type ForwardedRef, useContext } from 'react'
import {
    composeRenderProps,
    FieldErrorContext as RACFieldErrorContext,
    Group as RACGroup,
} from 'react-aria-components'
import { tv } from 'tailwind-variants'

import { fieldVariants } from '../../styles/field-variants'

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
    // A field gives what it holds a place for its errors, so a group that has one is that field's box.
    const isField = useContext(RACFieldErrorContext) != null

    return (
        <RACGroup
            {...props}
            className={composeRenderProps(props.className, (className, renderProps) =>
                fieldGroupStyles({
                    ...renderProps,
                    className,
                    isBorderless,
                    isField,
                })
            )}
            data-field-group
            ref={ref}
        />
    )
}
FieldGroup.displayName = 'FieldGroup'

// The fields inside leave their border, background and corners to the group: see `fieldVariants`.
const fieldGroupStyles = tv({
    base: ['group relative', 'flex items-center', 'overflow-hidden'],
    extend: fieldVariants,
    variants: {
        isField: {
            // A row of fields: a line between each, in the group's border color, and each draws
            // its own ring, inside the group's edge.
            false: [
                '*:border-0 *:border-inherit *:not-last:border-e',
                'focus-visible:outline-0 **:data-focus-visible:-outline-offset-2',
            ],
            // A field's box: its ring stands for whatever inside has focus.
            true: '**:focus-visible:outline-0',
        },
    },
})
