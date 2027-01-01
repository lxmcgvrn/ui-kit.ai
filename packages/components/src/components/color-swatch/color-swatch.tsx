"use client";

import type { ForwardedRef } from "react";
import type { ColorSwatchProps as RACColorSwatchProps } from "react-aria-components";

import { ColorSwatch as RACColorSwatch } from "react-aria-components";
import { tv } from "tailwind-variants";

import { mergeClassName } from "../../lib/merge-class-name";

export interface ColorSwatchProps extends RACColorSwatchProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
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
      className={mergeClassName(colorSwatchStyles(), props.className)}
    />
  );
}
ColorSwatch.displayName = "ColorSwatch";

const colorSwatchStyles = tv({
  base: [
    // layout
    "inline-block size-8",
    // shape
    "rounded-sm border shadow-sm",
    // color
    "border-lo-contrast",
  ],
});
