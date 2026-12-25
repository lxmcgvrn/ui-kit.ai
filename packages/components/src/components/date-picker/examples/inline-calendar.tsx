"use client";

import { parseDate } from "@internationalized/date";
import {
  Calendar,
  DateInput,
  DatePicker,
  FieldGroup,
  Label,
} from "@ui-kit.ai/components";

export default function DatePickerInlineCalendar() {
  return (
    <DatePicker className="w-fit" defaultValue={parseDate("2026-06-18")}>
      <Label>Release date</Label>
      <FieldGroup className="mb-4">
        <DateInput />
      </FieldGroup>
      <Calendar autoFocus={false} />
    </DatePicker>
  );
}
