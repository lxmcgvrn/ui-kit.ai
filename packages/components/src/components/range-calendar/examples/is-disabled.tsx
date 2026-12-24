"use client";

import { parseDate } from "@internationalized/date";
import { RangeCalendar } from "@ui-kit.ai/components";

export default function RangeCalendarIsDisabled() {
  return (
    <RangeCalendar
      aria-label="Release dates"
      defaultFocusedValue={parseDate("2026-06-09")}
      isDisabled
    />
  );
}
