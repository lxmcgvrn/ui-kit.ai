"use client";

import type { ForwardedRef } from "react";
import type { DateInputProps as RACDateInputProps } from "react-aria-components";

import { useImperativeHandle, useRef } from "react";
import {
  DateInput as RACDateInput,
  DateSegment as RACDateSegment,
} from "react-aria-components";
import { tv } from "tailwind-variants";

import type { DateField } from "../date-field/date-field";
import type { DatePicker } from "../date-picker/date-picker";
import type { DateRangePicker } from "../date-range-picker/date-range-picker";
import type { TimeField } from "../time-field/time-field";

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
 * {@linkcode DateInput} is the date or time in a {@linkcode DateField}, {@linkcode TimeField}, {@linkcode DatePicker} or
 * {@linkcode DateRangePicker}.
 *
 * @see https://react-aria.adobe.com/DateField
 */
export function DateInput({ isBorderless, ref, ...props }: DateInputProps) {
  const inputRef = useRef<HTMLDivElement>(null);

  // A date has no single control to focus, so without this a form library can't focus it when a submit fails.
  useImperativeHandle(ref, () => {
    const input = inputRef.current as HTMLDivElement;
    input.focus = (options) => {
      input.querySelector<HTMLElement>("[role=spinbutton]")?.focus(options);
    };
    return input;
  }, []);

  return (
    <RACDateInput
      {...props}
      className={mergeClassName(
        dateInputStyles({ isBorderless }),
        props.className,
      )}
      ref={inputRef}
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
  extend: fieldVariants,
});

const segmentStyles = tv({
  base: [
    // shape
    "rounded-sm",
    // placeholder
    "placeholder-shown:text-placeholder",
    // context
    "not-type-literal:px-0.5 not-type-literal:tabular-nums",
    "type-literal:text-placeholder",
    // focus
    "outline-0",
    "focus:bg-accent-lo-contrast focus:text-on-accent",
  ],
});
