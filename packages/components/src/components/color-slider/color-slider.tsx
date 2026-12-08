import type { ColorSliderProps as RACColorSliderProps, SliderTrackProps as RACSliderTrackProps } from 'react-aria-components'

import {
  composeRenderProps,
  ColorSlider as RACColorSlider,
  ColorThumb as RACColorThumb,
  SliderTrack as RACSliderTrack,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { checkerboard } from '../lib/styles/checkerboard'
import { colorThumbStyles } from '../lib/styles/color-thumb'

/** Coarse enough to stay quiet under the track's own gradient. */
const CHECK_SIZE = '16px'

const sliderStyles = tv({
  base: ['w-full'],
})

const trackStyles = tv({
  base: ['relative', 'w-full', 'h-6', 'rounded-sm'],
})

/** Lays a checkerboard under the track's gradient, so transparency shows. */
const checkeredTrackStyle: RACSliderTrackProps['style'] = ({ defaultStyle }) => ({
  background: `${String(defaultStyle.background)}, ${checkerboard(CHECK_SIZE)}`,
})

export interface ColorSliderProps extends RACColorSliderProps {
  /** Rendered above the track — typically a `Label` or `SliderOutput`. */
  children?: RACColorSliderProps['children']
}

/** Selects a single color channel with a slider. */
export function ColorSlider(props: ColorSliderProps) {
  return (
    <RACColorSlider
      {...props}
      className={composeRenderProps(props.className, (className) => twMerge(sliderStyles(), className))}
    >
      {(renderProps) => (
        <>
          {typeof props.children === 'function' ? props.children(renderProps) : props.children}
          <RACSliderTrack
            className={trackStyles()}
            style={checkeredTrackStyle}
          >
            <RACColorThumb className={colorThumbStyles({ className: 'inset-y-1/2' })} />
          </RACSliderTrack>
        </>
      )}
    </RACColorSlider>
  )
}
ColorSlider.displayName = 'ColorSlider'
