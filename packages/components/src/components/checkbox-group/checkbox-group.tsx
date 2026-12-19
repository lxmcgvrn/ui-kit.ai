'use client'

import type { CheckboxGroupProps as RACCheckboxGroupProps } from 'react-aria-components'

import { type ForwardedRef } from 'react'
import { CheckboxGroup as RACCheckboxGroup } from 'react-aria-components'

import { mergeClassName } from '../../lib/merge-class-name'

export interface CheckboxGroupProps extends RACCheckboxGroupProps {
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
        <RACCheckboxGroup
            {...props}
            className={mergeClassName(
                ['group', props.isInvalid === true ? 'error' : ''],
                props.className
            )}
            ref={ref}
        >
            {props.children}
        </RACCheckboxGroup>
    )
}
CheckboxGroup.displayName = 'CheckboxGroup'
