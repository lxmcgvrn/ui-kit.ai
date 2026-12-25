"use client";

import { parseDate } from "@internationalized/date";
import { Calendar } from "@ui-kit.ai/components";

export default function CalendarMinMax() {
  return (
    <Calendar
      aria-label="Release date"
      maxValue={parseDate("2026-06-26")}
      minValue={parseDate("2026-06-08")}
    />
  );
}
