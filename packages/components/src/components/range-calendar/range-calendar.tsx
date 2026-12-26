"use client";

import type { ComponentProps, ForwardedRef } from "react";
import type {
  CalendarCellProps as RACCalendarCellProps,
  CalendarGridProps as RACCalendarGridProps,
  DateValue as RACDateValue,
  RangeCalendarProps as RACRangeCalendarProps,
} from "react-aria-components";

import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { useContext, useEffect, useRef } from "react";
import {
  CalendarCell as RACCalendarCell,
  CalendarGrid as RACCalendarGrid,
  CalendarGridBody as RACCalendarGridBody,
  CalendarGridHeader as RACCalendarGridHeader,
  CalendarHeaderCell as RACCalendarHeaderCell,
  CalendarHeading as RACCalendarHeading,
  RangeCalendar as RACRangeCalendar,
  RangeCalendarStateContext as RACRangeCalendarStateContext,
} from "react-aria-components";
import { tv, twMerge } from "tailwind-variants";

import { mergeClassName } from "../../lib/merge-class-name";
import { Button } from "../button/button";

/* -----------------------------------------------------------------------------
 * RangeCalendar
 * ---------------------------------------------------------------------------*/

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
      <RangeCalendarHeader />
      <RangeCalendarGrid />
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

/* -----------------------------------------------------------------------------
 * RangeCalendarHeader
 * ---------------------------------------------------------------------------*/

export interface RangeCalendarHeaderProps extends Omit<
  ComponentProps<"header">,
  "children"
> {
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
}

/**
 * {@linkcode RangeCalendarHeader} holds the buttons that change the months of a {@linkcode RangeCalendar}, on either
 * side of their names.
 */
export function RangeCalendarHeader(props: RangeCalendarHeaderProps) {
  return (
    <header
      {...props}
      className={twMerge(
        "absolute inset-x-0 top-0 flex justify-between",
        props.className,
      )}
    >
      <Button isIcon slot="previous" variant="tertiary">
        <IconChevronLeft aria-hidden className="rtl:rotate-180" />
      </Button>
      <Button isIcon slot="next" variant="tertiary">
        <IconChevronRight aria-hidden className="rtl:rotate-180" />
      </Button>
    </header>
  );
}
RangeCalendarHeader.displayName = "RangeCalendarHeader";

/* -----------------------------------------------------------------------------
 * RangeCalendarGrid
 * ---------------------------------------------------------------------------*/

export interface RangeCalendarGridProps extends Omit<
  RACCalendarGridProps,
  "children"
> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLTableElement>;
}

/**
 * {@linkcode RangeCalendarGrid} is one month of a {@linkcode RangeCalendar}, with its name and a row for each week.
 */
export function RangeCalendarGrid({ ref, ...props }: RangeCalendarGridProps) {
  return (
    <RACCalendarGrid
      {...props}
      className={twMerge(
        "size-fit border-separate border-spacing-x-0 border-spacing-y-1",
        props.className,
      )}
      ref={ref}
    >
      <caption className="py-1.5">
        <RACCalendarHeading
          className="text-hi-contrast text-sm font-medium"
          offset={props.offset}
        />
      </caption>
      <RACCalendarGridHeader>
        {(day) => (
          <RACCalendarHeaderCell className="text-lo-contrast size-9 text-center text-xs font-normal">
            {day}
          </RACCalendarHeaderCell>
        )}
      </RACCalendarGridHeader>
      <RACCalendarGridBody>
        {(date) => <RangeCalendarCell date={date} />}
      </RACCalendarGridBody>
    </RACCalendarGrid>
  );
}
RangeCalendarGrid.displayName = "RangeCalendarGrid";

function RangeCalendarCell(props: RACCalendarCellProps) {
  return (
    <RACCalendarCell {...props} className={cellStyles()}>
      {({ formattedDate, isToday }) => (
        <span className={dayStyles()}>
          {formattedDate}
          {isToday && (
            <span className="absolute bottom-1 size-1 rounded-full bg-current" />
          )}
        </span>
      )}
    </RACCalendarCell>
  );
}
RangeCalendarCell.displayName = "RangeCalendarCell";

// A day's part of the band behind the range. It's round where the range, a week or the month starts and ends.
const cellStyles = tv({
  base: [
    "group/day cursor-pointer outline-0",
    "selected:bg-accent-lo-contrast/20",
    "selection-start:rounded-s-full selection-end:rounded-e-full",
    "in-[td:first-child,td:has([data-outside-month])+td]:rounded-s-full",
    "in-[td:last-child,td:has(+td_[data-outside-month])]:rounded-e-full",
    "disabled:cursor-not-allowed",
    "outside-month:invisible",
  ],
});

// The circle around a day's number.
const dayStyles = tv({
  base: [
    "relative flex size-9 items-center justify-center rounded-full",
    "text-hi-contrast text-sm tabular-nums",
    "group-data-today/day:font-semibold",
    "outline-focus",
    "group-hover/day:bg-accent-lo-contrast/20",
    "group-focus-visible/day:outline-2 group-focus-visible/day:outline-offset-2",
    "group-pressed/day:bg-tint-md-contrast",
    "group-unavailable/day:line-through",
    "group-disabled/day:text-placeholder",
    "group-selection-start/day:bg-accent-lo-contrast group-selection-start/day:text-on-accent",
    "group-selection-start/day:group-pressed/day:bg-accent-hi-contrast",
    "group-selection-end/day:bg-accent-lo-contrast group-selection-end/day:text-on-accent",
    "group-selection-end/day:group-pressed/day:bg-accent-hi-contrast",
  ],
});
