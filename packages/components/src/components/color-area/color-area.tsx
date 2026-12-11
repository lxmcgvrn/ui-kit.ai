import type { ColorAreaProps as RACColorAreaProps } from 'react-aria-components'

import { composeRenderProps, ColorArea as RACColorArea, ColorThumb as RACColorThumb } from 'react-aria-components'
import { twMerge } from 'tailwind-merge'

import { colorThumbStyles } from '../../styles/color-thumb'

export interface ColorAreaProps extends Omit<RACColorAreaProps, 'children'> {}

/** Adjusts two channels of a color at once, on a two-dimensional gradient. */
export function ColorArea(props: ColorAreaProps) {
  return (
    <RACColorArea
      {...props}
      className={composeRenderProps(props.className, (className) =>
        twMerge('border-neutral-a4 size-48 rounded-sm border disabled:opacity-50', className)
      )}
    >
      <RACColorThumb className={colorThumbStyles()} />
    </RACColorArea>
  )
}
ColorArea.displayName = 'ColorArea'
