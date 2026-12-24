'use client'

import type { ForwardedRef } from 'react'
import type { ColorSwatchProps as RACColorSwatchProps } from 'react-aria-components'

import { ColorSwatch as RACColorSwatch } from 'react-aria-components'
import { tv, twMerge } from 'tailwind-variants'

export interface ColorSwatchProps extends RACColorSwatchProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode ColorSwatch} shows a preview of a color in a small square, such as next to the field that edits it.
 *
 * @see https://react-aria.adobe.com/ColorSwatch
 */
export function ColorSwatch(props: ColorSwatchProps) {
    return (
        <RACColorSwatch
            {...props}
            className={(renderProps) =>
                twMerge(
                    colorSwatchStyles(),
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className
                )
            }
        />
    )
}
ColorSwatch.displayName = 'ColorSwatch'

const colorSwatchStyles = tv({
    base: ['inline-block', 'size-8', 'rounded-sm', 'border-lo-contrast border', 'shadow-sm'],
})
