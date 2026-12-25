"use client";

import { parseDate } from "@internationalized/date";
import {
  DateField,
  DateInput,
  Description,
  Label,
} from "@ui-kit.ai/components";

export default function DateFieldIsReadOnly() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <DateField defaultValue={parseDate("2026-06-09")} isReadOnly>
        <Label>Release date</Label>
        <DateInput />
        <Description>When the package is published to npm.</Description>
      </DateField>
    </div>
  );
}
