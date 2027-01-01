"use client";

import type { FieldErrorProps as RACFieldErrorProps } from "react-aria-components";

import { type ForwardedRef } from "react";
import { FieldError as RACFieldError } from "react-aria-components";

import { mergeClassName } from "../../lib/merge-class-name";

export interface FieldErrorProps extends RACFieldErrorProps {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLElement>;
}

/**
 * {@linkcode FieldError} shows why a field's value is invalid, and screen readers read it out with the field.
 */
export function FieldError({ ref, ...props }: FieldErrorProps) {
  return (
    <RACFieldError
      {...props}
      className={mergeClassName(
        [
          // layout
          "block",
          // spacing
          "ms-(--choice-indent,0) mt-1",
          // color
          "error text-lo-contrast",
          // text
          "text-sm font-medium",
        ],
        props.className,
      )}
      ref={ref}
    />
  );
}
FieldError.displayName = "FieldError";
