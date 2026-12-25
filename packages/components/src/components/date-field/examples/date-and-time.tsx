"use client";

import { parseDateTime } from "@internationalized/date";
import {
  DateField,
  DateInput,
  Description,
  Label,
} from "@ui-kit.ai/components";

export default function DateFieldDateAndTime() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <DateField defaultValue={parseDateTime("2026-06-09T14:30")}>
        <Label>Release date</Label>
        <DateInput />
        <Description>When the package is published to npm.</Description>
      </DateField>
    </div>
  );
}
