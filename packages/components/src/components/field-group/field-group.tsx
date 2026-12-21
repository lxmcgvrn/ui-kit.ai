'use client'

import type { GroupProps as RACGroupProps } from 'react-aria-components'

import { type ForwardedRef } from 'react'
import { composeRenderProps, Group as RACGroup } from 'react-aria-components'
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

// The fields inside leave their border, background and corners to the group: see `fieldVariants`.
const fieldGroupStyles = tv({
    base: [
        'group relative',
        'flex items-center',
        'overflow-hidden',
        // A row of fields, rather than a field's box: a line between each, in the group's border
        // color. Each draws its own ring.
        'not-field-box:*:border-0 not-field-box:*:border-inherit not-field-box:*:not-last:border-e',
        'not-field-box:focus-visible:outline-0',
    ],
    extend: fieldVariants,
})
