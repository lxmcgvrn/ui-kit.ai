"use client";

import type { ColorPickerProps as RACColorPickerProps } from "react-aria-components";

import { ColorPicker as RACColorPicker } from "react-aria-components";

export interface ColorPickerProps extends RACColorPickerProps {}

/**
 * {@linkcode ColorPicker} shares a color between the color components inside it, which all show and edit it.
 *
 * @see https://react-aria.adobe.com/ColorPicker
 */
export function ColorPicker(props: ColorPickerProps) {
  return <RACColorPicker {...props} />;
}
ColorPicker.displayName = "ColorPicker";
