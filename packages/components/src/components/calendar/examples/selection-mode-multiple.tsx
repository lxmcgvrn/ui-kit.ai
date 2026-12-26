"use client";

import { parseDate } from "@internationalized/date";
import { Calendar } from "@ui-kit.ai/components";

export default function CalendarSelectionModeMultiple() {
  return (
    <Calendar
      aria-label="Release dates"
      defaultValue={[parseDate("2026-06-04"), parseDate("2026-06-18")]}
      selectionMode="multiple"
    />
  );
}
