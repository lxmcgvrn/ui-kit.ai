"use client";

import type { ForwardedRef } from "react";
import type {
  DateFieldProps as RACDateFieldProps,
  DateValue as RACDateValue,
} from "react-aria-components";

import { DateField as RACDateField } from "react-aria-components";

import { mergeClassName } from "../../lib/merge-class-name";
import { DateInput } from "../date-input/date-input";

export interface DateFieldProps<
  T extends RACDateValue = RACDateValue,
> extends RACDateFieldProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode DateField} lets a user type a date, or a date and time, one part at a time, with a label and help.
 *
 * @see https://react-aria.adobe.com/DateField
 */
export function DateField<T extends RACDateValue = RACDateValue>({
  children = <DateInput />,
  ref,
  ...props
}: DateFieldProps<T>) {
  return (
    <RACDateField
      {...props}
      className={mergeClassName(
        "group/field relative w-full invalid:intent-error",
        props.className,
      )}
      ref={ref}
    >
      {children}
    </RACDateField>
  );
}
DateField.displayName = "DateField";
