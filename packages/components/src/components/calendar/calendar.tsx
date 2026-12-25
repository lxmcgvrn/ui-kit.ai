"use client";

import type { ComponentProps, ForwardedRef } from "react";
import type {
  CalendarCellProps as RACCalendarCellProps,
  CalendarGridProps as RACCalendarGridProps,
  CalendarProps as RACCalendarProps,
  DateValue as RACDateValue,
} from "react-aria-components";

import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { useContext } from "react";
import {
  Calendar as RACCalendar,
  CalendarCell as RACCalendarCell,
  CalendarGrid as RACCalendarGrid,
  CalendarGridBody as RACCalendarGridBody,
  CalendarGridHeader as RACCalendarGridHeader,
  CalendarHeaderCell as RACCalendarHeaderCell,
  CalendarHeading as RACCalendarHeading,
  RangeCalendarStateContext as RACRangeCalendarStateContext,
} from "react-aria-components";
import { tv, twMerge } from "tailwind-variants";

import type { RangeCalendar } from "../range-calendar/range-calendar";

import { mergeClassName } from "../../lib/merge-class-name";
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
      className={mergeClassName("relative w-fit", props.className)}
    >
      {children}
    </RACCalendar>
  );
}
Calendar.displayName = "Calendar";

/* -----------------------------------------------------------------------------
 * CalendarHeader
 * ---------------------------------------------------------------------------*/

export interface CalendarHeaderProps extends Omit<
  ComponentProps<"header">,
  "children"
> {}

/**
 * {@linkcode CalendarHeader} holds the buttons that change the months of a {@linkcode Calendar} or
 * {@linkcode RangeCalendar}, on either side of their names.
 */
export function CalendarHeader(props: CalendarHeaderProps) {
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
CalendarHeader.displayName = "CalendarHeader";

/* -----------------------------------------------------------------------------
 * CalendarGrid
 * ---------------------------------------------------------------------------*/

export interface CalendarGridProps extends Omit<
  RACCalendarGridProps,
  "children"
> {
  /**
   * A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.
   */
  ref?: ForwardedRef<HTMLTableElement>;
}

/**
 * {@linkcode CalendarGrid} is one month of a {@linkcode Calendar} or {@linkcode RangeCalendar}, with its name and a row
 * for each week.
 */
export function CalendarGrid({ ref, ...props }: CalendarGridProps) {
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
        {(date) => <CalendarCell date={date} />}
      </RACCalendarGridBody>
    </RACCalendarGrid>
  );
}
CalendarGrid.displayName = "CalendarGrid";

function CalendarCell(props: RACCalendarCellProps) {
  const isRange = useContext(RACRangeCalendarStateContext) != null;

  return <RACCalendarCell {...props} className={cellStyles({ isRange })} />;
}
CalendarCell.displayName = "CalendarCell";

const cellStyles = tv({
  base: [
    "flex size-8 items-center justify-center",
    "text-hi-contrast text-sm tabular-nums",
    "focus-ring cursor-pointer",
    "hover:bg-tint-lo-contrast",
    "decoration-2 underline-offset-4 data-today:underline",
    "unavailable:line-through",
    "disabled:text-placeholder disabled:cursor-not-allowed",
    "outside-month:invisible",
  ],
  variants: {
    isRange: {
      false: "selected:bg-primary selected:text-accent rounded-sm",
      true: [
        "not-selected:rounded-sm selected:bg-tint-lo-contrast",
        "selection-start:bg-primary selection-start:text-accent selection-start:rounded-s-sm",
        "selection-end:bg-primary selection-end:text-accent selection-end:rounded-e-sm",
      ],
    },
  },
});
