"use client";

import { parseDate } from "@internationalized/date";
import { DateField, DateInput, Label } from "@ui-kit.ai/components";

export default function DateInputIsBorderless() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <DateField defaultValue={parseDate("2026-06-09")}>
        <Label>Release date</Label>
        <DateInput isBorderless />
      </DateField>
    </div>
  );
}
