"use client";

import type { ComponentPropsWithoutRef, ForwardedRef } from "react";
import type {
  DateRangePickerProps as RACDateRangePickerProps,
  DateValue as RACDateValue,
} from "react-aria-components";

import { DateRangePicker as RACDateRangePicker } from "react-aria-components";
import { twMerge } from "tailwind-variants";

import type { DateInput } from "../date-input/date-input";
import type { RangeCalendar } from "../range-calendar/range-calendar";

import { mergeClassName } from "../../lib/merge-class-name";

/* -----------------------------------------------------------------------------
 * DateRangePicker
 * ---------------------------------------------------------------------------*/

export interface DateRangePickerProps<
  T extends RACDateValue = RACDateValue,
> extends RACDateRangePickerProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode DateRangePicker} lets a user type the start and end of a range, or pick it in a {@linkcode RangeCalendar}.
 *
 * @see https://react-aria.adobe.com/DateRangePicker
 */
export function DateRangePicker<T extends RACDateValue = RACDateValue>({
  ref,
  ...props
}: DateRangePickerProps<T>) {
  return (
    <RACDateRangePicker
      {...props}
      className={mergeClassName(
        "group/field relative w-full invalid:intent-error",
        props.className,
      )}
      ref={ref}
    />
  );
}
DateRangePicker.displayName = "DateRangePicker";

/* -----------------------------------------------------------------------------
 * DateRangePickerSeparator
 * ---------------------------------------------------------------------------*/

export interface DateRangePickerSeparatorProps extends Omit<
  ComponentPropsWithoutRef<"span">,
  "aria-hidden" | "children"
> {
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLSpanElement>;
}

/**
 * {@linkcode DateRangePickerSeparator} is the dash between the start and end {@linkcode DateInput} of a
 * {@linkcode DateRangePicker}. Screen readers skip it, as each date is already named.
 */
export function DateRangePickerSeparator({
  className,
  ...props
}: DateRangePickerSeparatorProps) {
  return (
    <span {...props} aria-hidden className={twMerge("-mx-2", className)}>
      –
    </span>
  );
}
DateRangePickerSeparator.displayName = "DateRangePickerSeparator";
