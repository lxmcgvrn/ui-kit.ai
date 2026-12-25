"use client";

import { parseDate } from "@internationalized/date";
import { DateField, DateInput, FieldError, Label } from "@ui-kit.ai/components";

export default function DateFieldIsInvalid() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <DateField
        defaultValue={parseDate("2026-06-09")}
        isInvalid
        minValue={parseDate("2026-06-15")}
      >
        <Label>Release date</Label>
        <DateInput />
        <FieldError>Choose a date from June 15, 2026.</FieldError>
      </DateField>
    </div>
  );
}
