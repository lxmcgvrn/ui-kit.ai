import type { ColorSliderProps as RACColorSliderProps, SliderTrackProps as RACSliderTrackProps } from 'react-aria-components'

import {
  composeRenderProps,
  ColorSlider as RACColorSlider,
  ColorThumb as RACColorThumb,
  SliderTrack as RACSliderTrack,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

import { checkerboard } from '../../styles/checkerboard'
import { colorThumbStyles } from '../../styles/color-thumb'

export interface ColorSliderProps extends RACColorSliderProps {
  /** Rendered above the track — typically a `Label` or `SliderOutput`. */
  children?: RACColorSliderProps['children']
}

/** Selects a single color channel with a slider. */
export function ColorSlider(props: ColorSliderProps) {
  return (
    <RACColorSlider
      {...props}
      className={composeRenderProps(props.className, (className) => twMerge('w-full', className))}
    >
      {composeRenderProps(props.children, (children) => (
        <>
          {children}
          <RACSliderTrack
            className='relative h-6 w-full rounded-sm'
            style={checkeredTrackStyle}
          >
            <RACColorThumb className={colorThumbStyles({ className: 'inset-y-1/2' })} />
          </RACSliderTrack>
        </>
      ))}
    </RACColorSlider>
  )
}
ColorSlider.displayName = 'ColorSlider'

/** Lays a checkerboard under the track's gradient, so transparency shows. */
const checkeredTrackStyle: RACSliderTrackProps['style'] = ({ defaultStyle }) => ({
  background: `${String(defaultStyle.background)}, ${checkerboard(CHECK_SIZE)}`,
})

/** Coarse enough to stay quiet under the track's own gradient. */
const CHECK_SIZE = '16px'
