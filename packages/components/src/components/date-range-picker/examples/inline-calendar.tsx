"use client";

import { parseDate } from "@internationalized/date";
import {
  DateInput,
  DateRangePicker,
  FieldGroup,
  Label,
  RangeCalendar,
} from "@ui-kit.ai/components";

export default function DateRangePickerInlineCalendar() {
  return (
    <DateRangePicker
      className="w-fit"
      defaultValue={{
        end: parseDate("2026-06-18"),
        start: parseDate("2026-06-09"),
      }}
    >
      <Label>Release dates</Label>
      <FieldGroup className="mb-4">
        <DateInput slot="start" />
        <span aria-hidden className="-mx-2">
          –
        </span>
        <DateInput slot="end" />
      </FieldGroup>
      <RangeCalendar autoFocus={false} className="mx-auto" />
    </DateRangePicker>
  );
}
