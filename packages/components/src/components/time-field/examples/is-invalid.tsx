"use client";

import { parseTime } from "@internationalized/date";
import { DateInput, FieldError, Label, TimeField } from "@ui-kit.ai/components";

export default function TimeFieldIsInvalid() {
  return (
    <TimeField className="max-w-sm" defaultValue={parseTime("14:30")} isInvalid>
      <Label>Daily reminder</Label>
      <DateInput />
      <FieldError>Choose a time before 9:00 AM.</FieldError>
    </TimeField>
  );
}
