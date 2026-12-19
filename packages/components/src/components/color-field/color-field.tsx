'use client'

import type { ForwardedRef } from 'react'
import type { ColorFieldProps as AriaColorFieldProps } from 'react-aria-components'

import { ColorField as AriaColorField } from 'react-aria-components'
import { twMerge } from 'tailwind-variants'

import { Input } from '../input/input'

export interface ColorFieldProps extends AriaColorFieldProps {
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
        <AriaColorField
            {...props}
            className={(rp) =>
                twMerge(
                    'group relative w-full grow',
                    typeof props.className === 'function' ? props.className(rp) : props.className
                )
            }
            ref={ref}
        >
            {(renderProps) => (typeof children === 'function' ? children(renderProps) : children)}
        </AriaColorField>
    )
}
ColorField.displayName = 'ColorField'
