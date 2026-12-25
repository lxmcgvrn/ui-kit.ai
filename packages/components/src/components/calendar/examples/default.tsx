"use client";

import { parseDate } from "@internationalized/date";
import { Calendar } from "@ui-kit.ai/components";

export default function CalendarDefault() {
  return (
    <Calendar
      aria-label="Release date"
      defaultValue={parseDate("2026-06-18")}
    />
  );
}
