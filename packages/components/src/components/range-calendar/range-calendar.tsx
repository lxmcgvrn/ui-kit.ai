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
  const range = state?.anchorDate == null ? state?.highlightedRange : null;
  const previousRef = useRef(range);

  useEffect(() => {
    const previous = previousRef.current;
    previousRef.current = range;
    if (state == null || range == null) {
      return;
    }
    const isPickedInCalendar =
      state.isFocused &&
      [range.start, range.end].some(
        (date) => date.compare(state.focusedDate) === 0,
      );
    if (isPickedInCalendar) {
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
RangeMonth.displayName = "RangeMonth";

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
        "absolute inset-x-0.5 top-0 flex justify-between",
        props.className,
      )}
    >
      <Button className="border-0" isIcon slot="previous" variant="tertiary">
        <IconChevronLeft aria-hidden className="rtl:rotate-180" />
      </Button>
      <Button className="border-0" isIcon slot="next" variant="tertiary">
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
        "size-fit border-separate border-spacing-x-0 border-spacing-y-px",
        props.className,
      )}
      ref={ref}
    >
      <caption className="pt-1.25 pb-2.25">
        <RACCalendarHeading
          className="text-hi-contrast text-sm font-medium"
          offset={props.offset}
        />
      </caption>
      <RACCalendarGridHeader>
        {(day) => (
          <RACCalendarHeaderCell className="text-lo-contrast h-7.5 w-8.5 text-center text-xs font-normal">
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
  const { date } = props;

  return (
    <RACCalendarCell
      {...props}
      className={({ isSelectionEnd, isSelectionStart }) =>
        cellStyles({
          endsLater:
            date.day === date.calendar.getDaysInMonth(date) && !isSelectionEnd,
          startsEarlier: date.day === 1 && !isSelectionStart,
        })
      }
    >
      {({ formattedDate, isToday }) => (
        <span className={dayStyles()}>
          {formattedDate}
          {isToday && (
            <span className="absolute bottom-0.5 size-1 rounded-full bg-current" />
          )}
        </span>
      )}
    </RACCalendarCell>
  );
}
RangeCalendarCell.displayName = "RangeCalendarCell";

// A day's part of the band behind the range. It's round where the range or a week starts and ends, and fades out where
// the range goes on in another month.
const cellStyles = tv({
  base: [
    "group/day cursor-pointer outline-0",
    // slimmer than a day, to keep the weeks apart
    "bg-clip-content py-0.5",
    "selected:bg-accent-lo-contrast/20 from-(--theme-default-bg-accent-lo-contrast)/20",
    "selection-start:rounded-s-full selection-end:rounded-e-full",
    // starts and ends at the edge of the day's circle
    "selection-start:ps-0.5 selection-end:pe-0.5",
    "in-[td:first-child,td:has([data-outside-month])+td]:rounded-s-full",
    "in-[td:last-child,td:has(+td_[data-outside-month])]:rounded-e-full",
    "disabled:cursor-not-allowed",
    "outside-month:invisible",
  ],
  variants: {
    endsLater: {
      true: "selected:bg-transparent selected:bg-linear-to-r selected:rtl:bg-linear-to-l",
    },
    startsEarlier: {
      true: "selected:bg-transparent selected:bg-linear-to-l selected:rtl:bg-linear-to-r",
    },
  },
});

// The circle around a day's number.
const dayStyles = tv({
  base: [
    "relative mx-0.5 -my-0.5 flex size-7.5 items-center justify-center rounded-full",
    "text-hi-contrast text-sm tabular-nums",
    "group-selection-start/day:ms-0 group-selection-end/day:me-0",
    "group-data-today/day:font-semibold",
    "outline-focus -outline-offset-2",
    "group-hover/day:bg-tint-lo-contrast",
    "group-focus-visible/day:outline-2",
    "group-pressed/day:bg-tint-md-contrast",
    "group-unavailable/day:line-through",
    "group-disabled/day:text-placeholder",
    // on top of the band, which is the same blue
    "group-selected/day:group-hover/day:bg-accent-lo-contrast/20",
    "group-selected/day:group-pressed/day:bg-accent-lo-contrast/40",
    "group-selection-start/day:bg-accent-lo-contrast group-selection-start/day:text-on-accent",
    "group-selection-start/day:group-hover/day:bg-accent-md-contrast",
    "group-selection-start/day:group-pressed/day:bg-accent-hi-contrast",
    "group-selection-end/day:bg-accent-lo-contrast group-selection-end/day:text-on-accent",
    "group-selection-end/day:group-hover/day:bg-accent-md-contrast",
    "group-selection-end/day:group-pressed/day:bg-accent-hi-contrast",
    // outside the filled circles, which are nearly the ring's color
    "group-selection-start/day:outline-offset-2 group-selection-end/day:outline-offset-2",
  ],
});
