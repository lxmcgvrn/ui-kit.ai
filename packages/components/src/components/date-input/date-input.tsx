"use client";

import type { ForwardedRef } from "react";
import type { DateInputProps as RACDateInputProps } from "react-aria-components";

import {
  DateInput as RACDateInput,
  DateSegment as RACDateSegment,
} from "react-aria-components";
import { tv } from "tailwind-variants";

import type { DateField } from "../date-field/date-field";
import type { DateRangePicker } from "../date-range-picker/date-range-picker";

import { mergeClassName } from "../../lib/merge-class-name";
import { fieldVariants } from "../../styles/field-variants";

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
 * {@linkcode DateInput} is the date a user types in a {@linkcode DateField}, or one of the two in a
 * {@linkcode DateRangePicker}.
 *
 * @see https://react-aria.adobe.com/DateField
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
    // Keeps the space in a separator such as ", ", which would collapse.
    "whitespace-pre",
  ],
  extend: fieldVariants,
});

const segmentStyles = tv({
  base: [
    "rounded-sm caret-transparent outline-0",
    "not-type-literal:px-0.5 not-type-literal:tabular-nums",
    "type-literal:text-placeholder",
    "placeholder-shown:text-placeholder disabled:text-placeholder",
    "focus:bg-primary focus:text-accent",
  ],
});
