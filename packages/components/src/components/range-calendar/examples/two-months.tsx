"use client";

import { parseDate } from "@internationalized/date";
import {
  CalendarGrid,
  CalendarHeader,
  RangeCalendar,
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
      <CalendarHeader />
      <div className="flex gap-4 max-md:flex-col">
        <CalendarGrid />
        <CalendarGrid offset={{ months: 1 }} />
      </div>
    </RangeCalendar>
  );
}
