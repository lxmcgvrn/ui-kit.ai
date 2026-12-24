'use client'

import type { ForwardedRef } from 'react'
import type { ColorSliderProps as RACColorSliderProps } from 'react-aria-components'

import {
    ColorSlider as RACColorSlider,
    ColorThumb as RACColorThumb,
    SliderTrack as RACSliderTrack,
} from 'react-aria-components'
import { tv, twMerge } from 'tailwind-variants'

export interface ColorSliderProps extends RACColorSliderProps {
    /**
     * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
     */
    ref?: ForwardedRef<HTMLDivElement>
}

/**
 * {@linkcode ColorSlider} lets a user drag a thumb to adjust one channel of a color, such as its hue or alpha.
 *
 * @see https://react-aria.adobe.com/ColorSlider
 */
export function ColorSlider(props: ColorSliderProps) {
    return (
        <RACColorSlider
            {...props}
            className={(renderProps) =>
                twMerge(
                    sliderStyles(),
                    typeof props.className === 'function'
                        ? props.className(renderProps)
                        : props.className
                )
            }
        >
            {(renderProps) => (
                <>
                    {typeof props.children === 'function'
                        ? props.children(renderProps)
                        : props.children}
                    <RACSliderTrack
                        className={trackStyles()}
                        style={({ defaultStyle }) => ({
                            background: `${defaultStyle.background},
      repeating-conic-gradient(var(--theme-default-bg-tint-hi-contrast) 0% 25%, var(--theme-default-bg-base) 0% 50%) 50% / 16px 16px`,
                        })}
                    >
                        <RACColorThumb className={thumbStyles()} />
                    </RACSliderTrack>
                </>
            )}
        </RACColorSlider>
    )
}
ColorSlider.displayName = 'ColorSlider'

const sliderStyles = tv({
    base: ['w-full'],
})

const trackStyles = tv({
    base: ['relative', 'w-full', 'h-6', 'rounded-sm'],
})

const thumbStyles = tv({
    base: [
        'size-6',
        'inset-y-1/2',
        'rounded-full',
        'focus-ring',
        'border-3 border-[#ffffff]',
        'shadow-lg',
    ],
})
