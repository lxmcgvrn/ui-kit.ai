"use client";

import type { ForwardedRef } from "react";
import type { ColorWheelProps as RACColorWheelProps } from "react-aria-components";

import {
  ColorWheel as RACColorWheel,
  ColorWheelTrack as RACColorWheelTrack,
} from "react-aria-components";

import { ColorThumb } from "../../lib/color-thumb";
import { mergeClassName } from "../../lib/merge-class-name";

export interface ColorWheelProps
  extends
    Omit<RACColorWheelProps, "children" | "innerRadius" | "outerRadius">,
    Partial<Pick<RACColorWheelProps, "innerRadius" | "outerRadius">> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode ColorWheel} lets a user drag a thumb around a ring of every hue, to adjust the hue of a color.
 *
 * @see https://react-aria.adobe.com/ColorWheel
 */
export function ColorWheel({
  innerRadius = 72,
  outerRadius = 96,
  ...props
}: ColorWheelProps) {
  return (
    <RACColorWheel
      {...props}
      className={mergeClassName(
        ["w-fit", "disabled:opacity-50"],
        props.className,
      )}
      innerRadius={innerRadius}
      outerRadius={outerRadius}
    >
      <RACColorWheelTrack />
      <ColorThumb />
    </RACColorWheel>
  );
}
ColorWheel.displayName = "ColorWheel";
