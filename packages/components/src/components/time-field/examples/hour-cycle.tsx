"use client";

import { parseTime } from "@internationalized/date";
import { DateInput, Label, TimeField } from "@ui-kit.ai/components";

export default function TimeFieldHourCycle() {
  return (
    <TimeField
      className="max-w-sm"
      defaultValue={parseTime("14:30")}
      hourCycle={24}
    >
      <Label>Daily reminder</Label>
      <DateInput />
    </TimeField>
  );
}
