"use client";

import { parseDate } from "@internationalized/date";
import { Calendar, CalendarGrid, CalendarHeader } from "@ui-kit.ai/components";

export default function CalendarTwoMonths() {
  return (
    <Calendar
      aria-label="Release date"
      defaultValue={parseDate("2026-06-18")}
      visibleDuration={{ months: 2 }}
    >
      <CalendarHeader />
      <div className="flex gap-4 max-md:flex-col">
        <CalendarGrid />
        <CalendarGrid offset={{ months: 1 }} />
      </div>
    </Calendar>
  );
}
