"use client";

import { parseTime } from "@internationalized/date";
import { DateInput, Label, TimeField } from "@ui-kit.ai/components";

export default function TimeFieldIsDisabled() {
  return (
    <TimeField
      className="max-w-sm"
      defaultValue={parseTime("14:30")}
      isDisabled
    >
      <Label>Daily reminder</Label>
      <DateInput />
    </TimeField>
  );
}
