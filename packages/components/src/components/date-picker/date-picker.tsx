"use client";

import type { ForwardedRef } from "react";
import type {
  DatePickerProps as RACDatePickerProps,
  DateValue as RACDateValue,
} from "react-aria-components";

import { IconCalendar } from "@tabler/icons-react";
import { DatePicker as RACDatePicker } from "react-aria-components";

import type { Calendar } from "../calendar/calendar";
import type { DateRangePicker } from "../date-range-picker/date-range-picker";
import type { Popover } from "../popover/popover";

import { mergeClassName } from "../../lib/merge-class-name";
import {
  FieldButton,
  type FieldButtonProps,
} from "../field-button/field-button";

/* -----------------------------------------------------------------------------
 * DatePicker
 * ---------------------------------------------------------------------------*/

export interface DatePickerProps<
  T extends RACDateValue = RACDateValue,
> extends RACDatePickerProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode DatePicker} lets a user type a date one part at a time, or open a {@linkcode Calendar} and pick it there.
 *
 * @see https://react-aria.adobe.com/DatePicker
 */
export function DatePicker<T extends RACDateValue = RACDateValue>(
  props: DatePickerProps<T>,
) {
  return (
    <RACDatePicker
      {...props}
      className={mergeClassName(
        "group/field relative w-full invalid:intent-error",
        props.className,
      )}
    />
  );
}
DatePicker.displayName = "DatePicker";

/* -----------------------------------------------------------------------------
 * DatePickerButton
 * ---------------------------------------------------------------------------*/

export interface DatePickerButtonProps extends FieldButtonProps {}

/**
 * {@linkcode DatePickerButton} opens the {@linkcode Popover} of a {@linkcode DatePicker} or {@linkcode DateRangePicker}.
 */
export function DatePickerButton({
  children = <IconCalendar aria-hidden />,
  ...props
}: DatePickerButtonProps) {
  return (
    <FieldButton
      {...props}
      className={mergeClassName("ml-auto", props.className)}
    >
      {children}
    </FieldButton>
  );
}
DatePickerButton.displayName = "DatePickerButton";
