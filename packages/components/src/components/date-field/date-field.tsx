"use client";

import type { ForwardedRef } from "react";
import type {
  DateFieldProps as RACDateFieldProps,
  DateInputProps as RACDateInputProps,
  DateValue as RACDateValue,
} from "react-aria-components";

import {
  DateField as RACDateField,
  DateInput as RACDateInput,
  DateSegment as RACDateSegment,
} from "react-aria-components";
import { tv } from "tailwind-variants";

import type { DateRangePicker } from "../date-range-picker/date-range-picker";

import { mergeClassName } from "../../lib/merge-class-name";
import { fieldVariants } from "../../styles/field-variants";

/* -----------------------------------------------------------------------------
 * DateField
 * ---------------------------------------------------------------------------*/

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
        "group invalid:error relative w-full",
        props.className,
      )}
      ref={ref}
    >
      {children}
    </RACDateField>
  );
}
DateField.displayName = "DateField";

/* -----------------------------------------------------------------------------
 * DateInput
 * ---------------------------------------------------------------------------*/

export interface DateInputProps extends Omit<RACDateInputProps, "children"> {
  /**
   * Whether to hide the field's border, such as when it sits inside another bordered element.
   */
  isBorderless?: boolean;
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode DateInput} is the date inside a {@linkcode DateField}, or one of the two in a {@linkcode DateRangePicker}.
 */
export function DateInput({ isBorderless, ref, ...props }: DateInputProps) {
  return (
    <RACDateInput
      {...props}
      className={mergeClassName(
        dateInputStyles({ isBorderless }),
        props.className,
      )}
      ref={ref}
    >
      {(segment) => (
        <RACDateSegment className={segmentStyles()} segment={segment} />
      )}
    </RACDateInput>
  );
}
DateInput.displayName = "DateInput";

const dateInputStyles = tv({
  base: [
    "flex items-center",
    "px-3 py-1.25",
    "in-data-field-group:not-first:ps-1 in-data-field-group:not-last:pe-1",
    "w-full in-data-field-group:w-auto",
    "whitespace-nowrap",
  ],
  extend: fieldVariants,
});

const segmentStyles = tv({
  base: [
    "rounded-sm outline-0",
    "tabular-nums caret-transparent",
    "not-type-literal:px-0.5 type-literal:text-placeholder",
    "placeholder-shown:text-placeholder disabled:text-placeholder",
    "focus:bg-primary focus:text-accent",
  ],
});
