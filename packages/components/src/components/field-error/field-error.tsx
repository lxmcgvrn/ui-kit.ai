"use client";

import type { FieldErrorProps as RACFieldErrorProps } from "react-aria-components";

import { type ForwardedRef } from "react";
import { FieldError as RACFieldError } from "react-aria-components";
import { tv } from "tailwind-variants";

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
      className={mergeClassName(fieldErrorStyles(), props.className)}
      ref={ref}
    />
  );
}
FieldError.displayName = "FieldError";

const fieldErrorStyles = tv({
  base: [
    "block",
    "ms-(--choice-indent,0) mt-1",
    "text-sm font-medium text-lo-contrast",
    "intent-error",
  ],
});
