"use client";

import type { ForwardedRef } from "react";
import type { ColorAreaProps as RACColorAreaProps } from "react-aria-components";

import { ColorArea as RACColorArea } from "react-aria-components";

import { ColorThumb } from "../../lib/color-thumb";
import { mergeClassName } from "../../lib/merge-class-name";

export interface ColorAreaProps extends Omit<RACColorAreaProps, "children"> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode ColorArea} lets a user drag a thumb across a square, to adjust two channels of a color at once.
 *
 * @see https://react-aria.adobe.com/ColorArea
 */
export function ColorArea(props: ColorAreaProps) {
  return (
    <RACColorArea
      {...props}
      className={mergeClassName(
        ["aspect-square w-full", "rounded-sm", "disabled:opacity-50"],
        props.className,
      )}
    >
      <ColorThumb />
    </RACColorArea>
  );
}
ColorArea.displayName = "ColorArea";
