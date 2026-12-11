import type {
  ColorSwatchPickerItemProps as RACColorSwatchPickerItemProps,
  ColorSwatchPickerProps as RACColorSwatchPickerProps,
} from 'react-aria-components'

import {
  composeRenderProps,
  ColorSwatchPicker as RACColorSwatchPicker,
  ColorSwatchPickerItem as RACColorSwatchPickerItem,
} from 'react-aria-components'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { ColorSwatch } from '../color-swatch/color-swatch'

/* -------------------------------------------------------------------------------------------------
 * Color swatch picker
 * -----------------------------------------------------------------------------------------------*/

export interface ColorSwatchPickerProps extends RACColorSwatchPickerProps {}

/** A set of color swatches to choose one color from. */
export function ColorSwatchPicker({ layout = 'grid', ...props }: ColorSwatchPickerProps) {
  return (
    <RACColorSwatchPicker
      {...props}
      className={composeRenderProps(props.className, (className) => twMerge(pickerStyles({ layout }), className))}
      layout={layout}
    />
  )
}
ColorSwatchPicker.displayName = 'ColorSwatchPicker'

const pickerStyles = tv({
  base: 'flex gap-2',
  variants: {
    layout: {
      grid: 'flex-row flex-wrap items-center',
      stack: 'flex-col items-start',
    },
  },
})

/* -------------------------------------------------------------------------------------------------
 * Color swatch picker item
 * -----------------------------------------------------------------------------------------------*/

export interface ColorSwatchPickerItemProps extends RACColorSwatchPickerItemProps {
  /** Rendered inside the item. Defaults to a `ColorSwatch` of the item's own color. */
  children?: RACColorSwatchPickerItemProps['children']
}

/** A single selectable swatch inside a {@link ColorSwatchPicker}. */
export function ColorSwatchPickerItem({ children = <ColorSwatch />, ...props }: ColorSwatchPickerItemProps) {
  return (
    <RACColorSwatchPickerItem
      {...props}
      className={composeRenderProps(props.className, (className) => twMerge(itemStyles(), className))}
    >
      {children}
    </RACColorSwatchPickerItem>
  )
}
ColorSwatchPickerItem.displayName = 'ColorSwatchPickerItem'

const itemStyles = tv({
  base: [
    'cursor-pointer rounded-sm',
    'selected:outline-2 forced-colors:selected:outline-[Highlight] outline-offset-2 outline-(--theme-default-bg-primary)',
    'disabled:cursor-not-allowed disabled:opacity-50',
  ],
})
