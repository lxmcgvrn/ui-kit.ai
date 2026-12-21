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
 * {@linkcode FieldGroup} styles several controls as a single field, such as an input together with its buttons.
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
            data-variant-borderless={isBorderless}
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
        // The group's border takes the place of its fields' own.
        '**:data-[variant-borderless=true]:border-0',
    ],
    extend: fieldVariants,
})
