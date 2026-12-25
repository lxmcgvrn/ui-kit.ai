"use client";

import type { ForwardedRef } from "react";
import type { DateInputProps as RACDateInputProps } from "react-aria-components";

import {
  DateInput as RACDateInput,
  DateSegment as RACDateSegment,
} from "react-aria-components";
import { tv } from "tailwind-variants";

import type { DateField } from "../date-field/date-field";
import type { DatePicker } from "../date-picker/date-picker";
import type { TimeField } from "../time-field/time-field";

import { mergeClassName } from "../../lib/merge-class-name";
import { fieldControlStyles } from "../../styles/field";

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
 * {@linkcode DateInput} is the date or time in a {@linkcode DateField}, {@linkcode DatePicker} or {@linkcode TimeField}, one part
 * at a time.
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
  base: "whitespace-nowrap",
  extend: fieldControlStyles,
});

const segmentStyles = tv({
  base: [
    "rounded-sm outline-0",
    "not-type-literal:px-0.5 not-type-literal:tabular-nums",
    "type-literal:text-placeholder placeholder-shown:text-placeholder",
    "focus:bg-primary focus:text-accent",
  ],
});
