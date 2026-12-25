"use client";

import { parseDate } from "@internationalized/date";
import {
  RangeCalendar,
  RangeCalendarGrid,
  RangeCalendarHeader,
} from "@ui-kit.ai/components";

export default function RangeCalendarTwoMonths() {
  return (
    <RangeCalendar
      aria-label="Release dates"
      defaultValue={{
        end: parseDate("2026-07-09"),
        start: parseDate("2026-06-18"),
      }}
      visibleDuration={{ months: 2 }}
    >
      <RangeCalendarHeader />
      <div className="flex gap-8 max-md:flex-col">
        <RangeCalendarGrid />
        <RangeCalendarGrid offset={{ months: 1 }} />
      </div>
    </RangeCalendar>
  );
}
