"use client";

import type { ForwardedRef } from "react";
import type {
  DateValue as RACDateValue,
  RangeCalendarProps as RACRangeCalendarProps,
} from "react-aria-components";

import { useContext, useEffect, useRef } from "react";
import {
  RangeCalendar as RACRangeCalendar,
  RangeCalendarStateContext as RACRangeCalendarStateContext,
} from "react-aria-components";

import { mergeClassName } from "../../lib/merge-class-name";
import { CalendarGrid, CalendarHeader } from "../calendar/calendar";

export interface RangeCalendarProps<
  T extends RACDateValue = RACDateValue,
> extends RACRangeCalendarProps<T> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode RangeCalendar} shows one or more months, where a user picks the start and the end of a range.
 *
 * @see https://react-aria.adobe.com/RangeCalendar
 */
export function RangeCalendar<T extends RACDateValue = RACDateValue>({
  children = (
    <>
      <CalendarHeader />
      <CalendarGrid />
    </>
  ),
  ref,
  ...props
}: RangeCalendarProps<T>) {
  return (
    <RACRangeCalendar
      {...props}
      className={mergeClassName("relative w-fit", props.className)}
      ref={ref}
    >
      {(renderProps) => (
        <>
          {typeof children === "function" ? children(renderProps) : children}
          <TypedDateMonth />
        </>
      )}
    </RACRangeCalendar>
  );
}
RangeCalendar.displayName = "RangeCalendar";

/**
 * Shows the month of a date typed in a `DateRangePicker`. React Aria only does so as a calendar opens, and one that
 * isn't in a popover is always open.
 */
function TypedDateMonth() {
  const state = useContext(RACRangeCalendarStateContext);
  const range = state?.anchorDate == null ? state?.highlightedRange : null;
  const previousRef = useRef(range);

  useEffect(() => {
    const previous = previousRef.current;
    previousRef.current = range;
    if (state == null || range == null || state.isFocused) {
      return;
    }
    if (previous == null || range.start.compare(previous.start) !== 0) {
      state.setFocusedDate(range.start);
    } else if (range.end.compare(previous.end) !== 0) {
      state.setFocusedDate(range.end);
    }
  }, [range, state]);

  return null;
}
TypedDateMonth.displayName = "TypedDateMonth";
