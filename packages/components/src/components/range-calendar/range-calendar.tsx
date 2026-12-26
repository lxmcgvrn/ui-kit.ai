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
        "size-fit border-separate border-spacing-x-0 border-spacing-y-0.5",
        props.className,
      )}
      ref={ref}
    >
      <caption className="pt-1.25 pb-2">
        <RACCalendarHeading
          className="text-hi-contrast text-sm font-medium"
          offset={props.offset}
        />
      </caption>
      <RACCalendarGridHeader>
        {(day) => (
          <RACCalendarHeaderCell className="text-lo-contrast h-7.25 w-8.25 text-center text-xs font-normal">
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
    <RACCalendarCell {...props} className={cellStyles()}>
      {({ formattedDate, isSelectionEnd, isSelectionStart, isToday }) => (
        <>
          <span
            className={bandStyles({
              endsLater:
                date.day === date.calendar.getDaysInMonth(date) &&
                !isSelectionEnd,
              startsEarlier: date.day === 1 && !isSelectionStart,
            })}
          />
          <span className={dayStyles()}>
            {formattedDate}
            {isToday && (
              <span className="absolute bottom-0.5 size-1 rounded-full bg-current" />
            )}
          </span>
        </>
      )}
    </RACCalendarCell>
  );
}
RangeCalendarCell.displayName = "RangeCalendarCell";

const cellStyles = tv({
  base: [
    "group/day relative flex cursor-pointer justify-center outline-0",
    // keeps its ring above the days around it
    "focus-visible:z-1",
    "disabled:cursor-not-allowed",
    "outside-month:invisible",
  ],
});

// A day's part of the band behind the range. It ends at the edge of the day's circle where the range or a week starts
// and ends, and fades out where the range goes on in another month.
const bandStyles = tv({
  base: [
    "absolute inset-0",
    "from-(--theme-default-bg-tint-md-contrast)",
    "group-selected/day:bg-tint-md-contrast",
    "group-selection-start/day:inset-s-0.5 group-selection-start/day:rounded-s-full",
    "group-selection-end/day:inset-e-0.5 group-selection-end/day:rounded-e-full",
    "in-[td:first-child]:inset-s-0.5 in-[td:first-child]:rounded-s-full",
    "in-[td:last-child]:inset-e-0.5 in-[td:last-child]:rounded-e-full",
  ],
  variants: {
    endsLater: {
      true: [
        "group-selected/day:bg-transparent",
        "group-selected/day:bg-linear-to-r group-selected/day:rtl:bg-linear-to-l",
      ],
    },
    startsEarlier: {
      true: [
        "group-selected/day:bg-transparent",
        "group-selected/day:bg-linear-to-l group-selected/day:rtl:bg-linear-to-r",
      ],
    },
  },
});

// The circle around a day's number.
const dayStyles = tv({
  base: [
    "relative flex size-7.25 items-center justify-center rounded-full",
    "text-hi-contrast text-sm tabular-nums",
    "group-data-today/day:font-semibold",
    "outline-focus -outline-offset-2",
    "group-hover/day:bg-tint-lo-contrast",
    "group-focus-visible/day:outline-2",
    "group-pressed/day:bg-tint-md-contrast",
    "group-unavailable/day:line-through",
    "group-disabled/day:text-placeholder",
    "group-selected/day:group-hover/day:bg-tint-hi-contrast",
    "group-selected/day:group-pressed/day:bg-tint-hi-contrast",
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
