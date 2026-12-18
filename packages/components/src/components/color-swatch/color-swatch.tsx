'use client'

import type { ColorSwatchProps as RACColorSwatchProps } from 'react-aria-components'

import { ColorSwatch as RACColorSwatch } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

const colorSwatchStyles = tv({
    base: ['inline-block', 'size-8', 'rounded', 'border-default border', 'shadow-sm'],
})

export interface ColorSwatchProps extends RACColorSwatchProps {}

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
