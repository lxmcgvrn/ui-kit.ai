"use client";

import { parseDate } from "@internationalized/date";
import { RangeCalendar } from "@ui-kit.ai/components";

export default function RangeCalendarDefault() {
  return (
    <RangeCalendar
      aria-label="Release dates"
      defaultValue={{
        end: parseDate("2026-06-18"),
        start: parseDate("2026-06-09"),
      }}
    />
  );
}
