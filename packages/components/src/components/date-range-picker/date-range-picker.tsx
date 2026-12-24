"use client";

import type { ForwardedRef } from "react";
import type {
  DateRangePickerProps as RACDateRangePickerProps,
  DateValue as RACDateValue,
} from "react-aria-components";

import { IconCalendar } from "@tabler/icons-react";
import { DateRangePicker as RACDateRangePicker } from "react-aria-components";

import type { Popover } from "../popover/popover";
import type { RangeCalendar } from "../range-calendar/range-calendar";

import { mergeClassName } from "../../lib/merge-class-name";
import {
  FieldButton,
  type FieldButtonProps,
} from "../field-button/field-button";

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
        "group invalid:error relative w-full",
        props.className,
      )}
      ref={ref}
    />
  );
}
DateRangePicker.displayName = "DateRangePicker";

/* -----------------------------------------------------------------------------
 * DateRangePickerButton
 * ---------------------------------------------------------------------------*/

export interface DateRangePickerButtonProps extends FieldButtonProps {}

/**
 * {@linkcode DateRangePickerButton} opens the {@linkcode Popover} of a {@linkcode DateRangePicker}.
 */
export function DateRangePickerButton({
  children = <IconCalendar aria-hidden />,
  ...props
}: DateRangePickerButtonProps) {
  return (
    <FieldButton
      {...props}
      className={mergeClassName("ml-auto", props.className)}
    >
      {children}
    </FieldButton>
  );
}
DateRangePickerButton.displayName = "DateRangePickerButton";
