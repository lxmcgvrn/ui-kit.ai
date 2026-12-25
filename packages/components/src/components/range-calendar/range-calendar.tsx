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
      className={mergeClassName(
        // as tall as six weeks, so that nothing around it moves as the month changes
        "relative min-h-63 w-fit",
        props.className,
      )}
      ref={ref}
    >
      {(renderProps) => (
        <>
          {typeof children === "function" ? children(renderProps) : children}
          <RangeMonth />
        </>
      )}
    </RACRangeCalendar>
  );
}
RangeCalendar.displayName = "RangeCalendar";

/**
 * Shows the month of a range set outside the calendar, such as one typed in a `DateRangePicker`. React Aria only does
 * so as a calendar opens.
 */
function RangeMonth() {
  const state = useContext(RACRangeCalendarStateContext);
  const range = state?.highlightedRange;
  const previousRef = useRef(range);

  useEffect(() => {
    const previous = previousRef.current;
    previousRef.current = range;
    const isPicking = state?.anchorDate != null;
    if (state == null || range == null || isPicking) {
      return;
    }
    // A range picked in the calendar ends on the focused day, so this only moves for one set outside it.
    if (previous == null || range.start.compare(previous.start) !== 0) {
      state.setFocusedDate(range.start);
    } else if (range.end.compare(previous.end) !== 0) {
      state.setFocusedDate(range.end);
    }
  }, [range, state]);

  return null;
}
RangeMonth.displayName = "RangeMonth";
