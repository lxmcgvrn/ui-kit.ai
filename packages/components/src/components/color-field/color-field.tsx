'use client'

import type { ForwardedRef } from 'react'
import type { ColorFieldProps as RACColorFieldProps } from 'react-aria-components'

import { ColorField as RACColorField } from 'react-aria-components'
import { twMerge } from 'tailwind-variants'

import { Input } from '../input/input'

export interface ColorFieldProps extends RACColorFieldProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode ColorField} lets a user type a color as a hex value, or edit one of its channels, such as the hue.
 *
 * @see https://react-aria.adobe.com/ColorField
 */
export function ColorField({ children = <Input />, ref, ...props }: ColorFieldProps) {
    return (
        <RACColorField
            {...props}
            className={(renderProps) =>
                twMerge(
                    'group relative w-full grow',
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className
                )
            }
            ref={ref}
        >
            {(renderProps) => (typeof children === 'function' ? children(renderProps) : children)}
        </RACColorField>
    )
}
ColorField.displayName = 'ColorField'
