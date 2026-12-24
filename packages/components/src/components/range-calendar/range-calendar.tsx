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
> {}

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
        "size-fit border-separate border-spacing-x-0 border-spacing-y-0.5",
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
          <RACCalendarHeaderCell className="text-lo-contrast size-8 text-center text-xs font-normal">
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
  return <RACCalendarCell {...props} className={cellStyles()} />;
}
RangeCalendarCell.displayName = "RangeCalendarCell";

const cellStyles = tv({
  base: [
    "flex size-8 items-center justify-center",
    "text-hi-contrast text-sm tabular-nums",
    "focus-ring cursor-pointer",
    "not-selected:rounded-sm",
    "hover:bg-tint-lo-contrast selected:bg-tint-lo-contrast",
    "selection-start:bg-primary selection-start:text-accent selection-start:rounded-s-sm",
    "selection-end:bg-primary selection-end:text-accent selection-end:rounded-e-sm",
    "decoration-2 underline-offset-4 data-today:underline",
    "unavailable:line-through",
    "disabled:text-placeholder disabled:cursor-not-allowed",
    "outside-month:invisible",
  ],
});
