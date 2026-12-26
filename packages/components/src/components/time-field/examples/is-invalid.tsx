"use client";

import { parseTime } from "@internationalized/date";
import { DateInput, FieldError, Label, TimeField } from "@ui-kit.ai/components";

export default function TimeFieldIsInvalid() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <TimeField
        defaultValue={parseTime("14:30")}
        isInvalid
        maxValue={parseTime("09:00")}
      >
        <Label>Daily reminder</Label>
        <DateInput />
        <FieldError>Choose a time up to 9:00 AM.</FieldError>
      </TimeField>
    </div>
  );
}
