"use client";

import { parseTime } from "@internationalized/date";
import { DateInput, Label, TimeField } from "@ui-kit.ai/components";

export default function TimeFieldGranularity() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <TimeField defaultValue={parseTime("14:30:15")} granularity="second">
        <Label>Daily reminder</Label>
        <DateInput />
      </TimeField>
    </div>
  );
}
