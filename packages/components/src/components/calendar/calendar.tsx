"use client";

import type { ComponentProps, ForwardedRef } from "react";
import type {
  CalendarCellProps as RACCalendarCellProps,
  CalendarGridProps as RACCalendarGridProps,
  CalendarProps as RACCalendarProps,
  DateValue as RACDateValue,
} from "react-aria-components";

import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { useContext, useEffect, useRef } from "react";
import {
  Calendar as RACCalendar,
  CalendarCell as RACCalendarCell,
  CalendarGrid as RACCalendarGrid,
  CalendarGridBody as RACCalendarGridBody,
  CalendarGridHeader as RACCalendarGridHeader,
  CalendarHeaderCell as RACCalendarHeaderCell,
  CalendarHeading as RACCalendarHeading,
  CalendarStateContext as RACCalendarStateContext,
  RangeCalendarStateContext as RACRangeCalendarStateContext,
} from "react-aria-components";
import { tv, twMerge } from "tailwind-variants";

import type { RangeCalendar } from "../range-calendar/range-calendar";

import { mergeClassName } from "../../lib/merge-class-name";
import { calendarStyles } from "../../styles/calendar";
import { Button } from "../button/button";

/* -----------------------------------------------------------------------------
 * Calendar
 * ---------------------------------------------------------------------------*/

export interface CalendarProps<
  T extends RACDateValue = RACDateValue,
  M extends "multiple" | "single" = "single",
> extends RACCalendarProps<T, M> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLDivElement>;
}

/**
 * {@linkcode Calendar} shows the days of a month, for a user to pick one with a click or with the arrow keys.
 *
 * @see https://react-aria.adobe.com/Calendar
 */
export function Calendar<
  T extends RACDateValue = RACDateValue,
  M extends "multiple" | "single" = "single",
>({
  children = (
    <>
      <CalendarHeader />
      <CalendarGrid />
    </>
  ),
  ...props
}: CalendarProps<T, M>) {
  return (
    <RACCalendar
      {...props}
      className={mergeClassName(calendarStyles(), props.className)}
    >
      {(renderProps) => (
        <>
          {typeof children === "function" ? children(renderProps) : children}
          <SelectedMonth />
        </>
      )}
    </RACCalendar>
  );
}
Calendar.displayName = "Calendar";

/**
 * Shows the month of a date set outside the calendar, such as one typed in a field beside it. React Aria only does so
 * as a calendar opens.
 */
function SelectedMonth() {
  const state = useContext(RACCalendarStateContext);
  const value = state?.value;
  // Several dates have no one month to show.
  const date = value != null && "compare" in value ? value : null;
  const previousRef = useRef(date);

  useEffect(() => {
    const previous = previousRef.current;
    previousRef.current = date;
    if (state == null || date == null) {
      return;
    }
    // A date picked in the calendar already has the focus, so this only moves for one set outside it.
    if (previous == null || date.compare(previous) !== 0) {
      state.setFocusedDate(date);
    }
  }, [date, state]);

  return null;
}
SelectedMonth.displayName = "SelectedMonth";

/* -----------------------------------------------------------------------------
 * CalendarHeader
 * ---------------------------------------------------------------------------*/

export interface CalendarHeaderProps extends Omit<
  ComponentProps<"header">,
  "children"
> {
  /**
   * The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.
   */
  className?: string;
}

/**
 * {@linkcode CalendarHeader} holds the buttons that change the months of a {@linkcode Calendar} or
 * {@linkcode RangeCalendar}, on either side of their names.
 */
export function CalendarHeader(props: CalendarHeaderProps) {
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
CalendarHeader.displayName = "CalendarHeader";

/* -----------------------------------------------------------------------------
 * CalendarGrid
 * ---------------------------------------------------------------------------*/

export interface CalendarGridProps extends Omit<
  RACCalendarGridProps,
  "children"
> {
  /**
   * Whether to hide the month's name, such as below menus that show it. Screen readers still read it out.
   */
  isCaptionHidden?: boolean;
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLTableElement>;
}

/**
 * {@linkcode CalendarGrid} is one month of a {@linkcode Calendar} or {@linkcode RangeCalendar}, with its name and a row
 * for each week.
 */
export function CalendarGrid({
  isCaptionHidden = false,
  ref,
  ...props
}: CalendarGridProps) {
  return (
    <RACCalendarGrid
      {...props}
      className={twMerge(
        "size-fit border-separate border-spacing-x-0 border-spacing-y-0.5",
        props.className,
      )}
      ref={ref}
    >
      <caption className={isCaptionHidden ? "sr-only" : "pt-1.25 pb-2"}>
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
        {(date) => <CalendarCell date={date} />}
      </RACCalendarGridBody>
    </RACCalendarGrid>
  );
}
CalendarGrid.displayName = "CalendarGrid";

function CalendarCell(props: RACCalendarCellProps) {
  const { date } = props;
  const isRange = useContext(RACRangeCalendarStateContext) != null;

  return (
    <RACCalendarCell {...props} className={cellStyles()}>
      {({
        formattedDate,
        isSelected,
        isSelectionEnd,
        isSelectionStart,
        isToday,
      }) => (
        <>
          {isRange && (
            <span
              className={bandStyles({
                endsLater:
                  date.day === date.calendar.getDaysInMonth(date) &&
                  !isSelectionEnd,
                startsEarlier: date.day === 1 && !isSelectionStart,
              })}
            />
          )}
          <span
            className={dayStyles({
              isFilled: isRange
                ? isSelectionStart || isSelectionEnd
                : isSelected,
            })}
          >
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
CalendarCell.displayName = "CalendarCell";

const cellStyles = tv({
  base: [
    // layout
    "group/day relative flex justify-center",
    // behavior
    "cursor-pointer",
    // context
    "outside-month:invisible",
    // focus
    "outline-0",
    // keeps its ring above the days around it
    "focus-visible:z-1",
    // disabled
    "disabled:cursor-not-allowed",
  ],
});

// A day's part of the band behind the range. It ends at the edge of the day's circle where the range or a week starts
// and ends, and fades out where the range goes on in another month.
const bandStyles = tv({
  base: [
    // layout
    "absolute inset-0",
    // color
    "from-(--theme-default-bg-tint-md-contrast)",
    // context
    "group-selection-start/day:inset-s-0.5 group-selection-start/day:rounded-s-full",
    "group-selection-end/day:inset-e-0.5 group-selection-end/day:rounded-e-full",
    "in-[td:first-child]:inset-s-0.5 in-[td:first-child]:rounded-s-full",
    "in-[td:last-child]:inset-e-0.5 in-[td:last-child]:rounded-e-full",
    // selected
    "group-selected/day:bg-tint-md-contrast",
  ],
  variants: {
    endsLater: {
      true: [
        "group-selected/day:bg-transparent group-selected/day:bg-linear-to-r",
        "group-selected/day:rtl:bg-linear-to-l",
      ],
    },
    startsEarlier: {
      true: [
        "group-selected/day:bg-transparent group-selected/day:bg-linear-to-l",
        "group-selected/day:rtl:bg-linear-to-r",
      ],
    },
  },
});

// The circle around a day's number, filled for a date that's picked, and for the first and last of a range.
const dayStyles = tv({
  base: [
    // layout
    "relative flex size-7.25 items-center justify-center",
    // shape
    "rounded-full",
    // text
    "text-xs tabular-nums",
    // context
    "group-data-today/day:font-semibold",
    "group-unavailable/day:line-through",
    // focus
    "outline-focus",
    "group-focus-visible/day:outline-2",
  ],
  variants: {
    isFilled: {
      false: [
        // color
        "text-hi-contrast",
        // hover
        "group-hover/day:bg-tint-lo-contrast",
        // focus
        "-outline-offset-2",
        // pressed
        "group-pressed/day:bg-tint-md-contrast",
        // disabled
        "group-disabled/day:text-placeholder",
        // selected
        // on the band behind a range
        "group-selected/day:group-hover/day:bg-tint-hi-contrast",
        "group-selected/day:group-pressed/day:bg-tint-hi-contrast",
      ],
      true: [
        // color
        // the ring goes outside, because the circle is nearly its color
        "bg-accent-lo-contrast text-on-accent outline-offset-2",
        // hover
        "group-hover/day:bg-accent-md-contrast",
        // pressed
        "group-pressed/day:bg-accent-hi-contrast",
      ],
    },
  },
});
