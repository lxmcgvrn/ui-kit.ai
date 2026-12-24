"use client";

import { parseDate } from "@internationalized/date";
import { RangeCalendar } from "@ui-kit.ai/components";

export default function RangeCalendarMinMax() {
  return (
    <RangeCalendar
      aria-label="Release dates"
      maxValue={parseDate("2026-06-26")}
      minValue={parseDate("2026-06-08")}
    />
  );
}
