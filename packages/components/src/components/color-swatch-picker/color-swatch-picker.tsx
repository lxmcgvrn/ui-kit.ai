"use client";

import type { ForwardedRef } from "react";
import type {
  ColorSwatchPickerItemProps as RACColorSwatchPickerItemProps,
  ColorSwatchPickerProps as RACColorSwatchPickerProps,
} from "react-aria-components";

import {
  ColorSwatchPicker as RACColorSwatchPicker,
  ColorSwatchPickerItem as RACColorSwatchPickerItem,
} from "react-aria-components";
import { tv } from "tailwind-variants";

import { mergeClassName } from "../../lib/merge-class-name";
import { ColorSwatch } from "../color-swatch/color-swatch";

/* -----------------------------------------------------------------------------
 * ColorSwatchPicker
 * ---------------------------------------------------------------------------*/

export interface ColorSwatchPickerProps extends RACColorSwatchPickerProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode ColorSwatchPicker} lets a user pick one color from a short list, each shown as a {@linkcode ColorSwatch}.
 *
 * @see https://react-aria.adobe.com/ColorSwatchPicker
 */
export function ColorSwatchPicker(props: ColorSwatchPickerProps) {
  return (
    <RACColorSwatchPicker
      {...props}
      className={mergeClassName(
        "layout-stack:flex-col flex w-fit flex-wrap gap-1",
        props.className,
      )}
    />
  );
}
ColorSwatchPicker.displayName = "ColorSwatchPicker";

/* -----------------------------------------------------------------------------
 * ColorSwatchPickerItem
 * ---------------------------------------------------------------------------*/

export interface ColorSwatchPickerItemProps extends RACColorSwatchPickerItemProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode ColorSwatchPickerItem} is one color of a {@linkcode ColorSwatchPicker}, with a border while it's picked.
 */
export function ColorSwatchPickerItem({
  children = <ColorSwatch className="block" />,
  ...props
}: ColorSwatchPickerItemProps) {
  return (
    <RACColorSwatchPickerItem
      {...props}
      className={mergeClassName(itemStyles(), props.className)}
    >
      {children}
    </RACColorSwatchPickerItem>
  );
}
ColorSwatchPickerItem.displayName = "ColorSwatchPickerItem";

const itemStyles = tv({
  base: [
    // spacing
    "p-0.5",
    // shape
    "rounded-lg border-2",
    // color
    "text-hi-contrast border-transparent",
    // behavior
    "cursor-pointer",
    // motion
    "transition-colors ease-out",
    // hover
    "hover:border-md-contrast",
    // focus
    "focus-ring",
    // pressed
    "pressed:border-hi-contrast",
    // disabled
    "disabled:cursor-not-allowed disabled:opacity-50",
    // selected
    "selected:border-current",
    "selected:forced-colors:border-[Highlight]",
  ],
});
