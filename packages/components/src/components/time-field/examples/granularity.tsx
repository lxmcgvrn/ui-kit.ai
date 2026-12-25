"use client";

import { parseTime } from "@internationalized/date";
import { DateInput, Label, TimeField } from "@ui-kit.ai/components";

export default function TimeFieldGranularity() {
  return (
    <TimeField
      className="max-w-sm"
      defaultValue={parseTime("14:30:15")}
      granularity="second"
    >
      <Label>Daily reminder</Label>
      <DateInput />
    </TimeField>
  );
}
