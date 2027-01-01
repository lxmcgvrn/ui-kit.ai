"use client";

import type { ForwardedRef, ReactNode } from "react";
import type { LabelProps as RACLabelProps } from "react-aria-components";

import { Label as RACLabel } from "react-aria-components";
import { twMerge } from "tailwind-variants";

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
    <RACLabel
      {...props}
      className={twMerge(
        // layout
        "block w-fit",
        // spacing
        "mb-1",
        // color
        "text-lo-contrast",
        // text
        "text-sm font-medium",
        // behavior
        "cursor-default",
        // invalid
        "group-invalid:error",
        // disabled
        "group-disabled:cursor-not-allowed group-disabled:opacity-50",
        props.className,
      )}
    />
  );
}
Label.displayName = "Label";
