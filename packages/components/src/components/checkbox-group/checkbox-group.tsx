'use client'

import type { CheckboxGroupProps as AriaCheckboxGroupProps } from 'react-aria-components'

import { type ForwardedRef } from 'react'
import { CheckboxGroup as AriaCheckboxGroup } from 'react-aria-components'
import { twMerge } from 'tailwind-variants'

export interface CheckboxGroupProps extends AriaCheckboxGroupProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode CheckboxGroup} lets a user select any number of options from a list, under a single shared label.
 *
 * @see https://react-aria.adobe.com/CheckboxGroup
 */
export const CheckboxGroup = ({ ref, ...props }: CheckboxGroupProps) => {
    return (
        <AriaCheckboxGroup
            {...props}
            className={(renderProps) =>
                twMerge(
                    'group',
                    props.isInvalid === true ? 'error' : '',
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className
                )
            }
            ref={ref}
        >
            {props.children}
        </AriaCheckboxGroup>
    )
}
CheckboxGroup.displayName = 'CheckboxGroup'
