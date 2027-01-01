"use client";

import type { ForwardedRef, ReactNode } from "react";
import type { LabelProps as RACLabelProps } from "react-aria-components";

import { Label as RACLabel } from "react-aria-components";
import { tv, twMerge } from "tailwind-variants";

export interface LabelProps extends RACLabelProps {
  /**
   * The label's text.
   */
  children?: ReactNode;
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
  /**
   * The HTML element to render.
   */
  elementType?: string;
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLLabelElement>;
}

/**
 * {@linkcode Label} names a field, on screen and for screen readers, which read it out as the field is focused.
 */
export function Label(props: LabelProps) {
  return (
    <RACLabel {...props} className={twMerge(labelStyles(), props.className)} />
  );
}
Label.displayName = "Label";

const labelStyles = tv({
  base: [
    "w-fit",
    "block",
    "mb-1",
    "text-sm font-medium",
    "cursor-default",

    "text-lo-contrast",

    "group-invalid/field:error",
    "group-disabled/field:cursor-not-allowed",
    "group-disabled/field:opacity-50",
  ],
});
