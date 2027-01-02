"use client";

import type { ForwardedRef } from "react";
import type {
  TimeFieldProps as RACTimeFieldProps,
  TimeValue as RACTimeValue,
} from "react-aria-components";

import { TimeField as RACTimeField } from "react-aria-components";

import { mergeClassName } from "../../lib/merge-class-name";
import { DateInput } from "../date-input/date-input";

export interface TimeFieldProps<
  T extends RACTimeValue = RACTimeValue,
> extends RACTimeFieldProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode TimeField} lets a user type a time one part at a time, or change each part with the arrow keys.
 *
 * @see https://react-aria.adobe.com/TimeField
 */
export function TimeField<T extends RACTimeValue = RACTimeValue>({
  children = <DateInput />,
  ...props
}: TimeFieldProps<T>) {
  return (
    <RACTimeField
      {...props}
      className={mergeClassName(
        "group/field relative w-full invalid:intent-error",
        props.className,
      )}
    >
      {children}
    </RACTimeField>
  );
}
TimeField.displayName = "TimeField";
