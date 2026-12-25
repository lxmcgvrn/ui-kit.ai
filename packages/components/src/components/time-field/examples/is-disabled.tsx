"use client";

import { parseTime } from "@internationalized/date";
import { DateInput, Label, TimeField } from "@ui-kit.ai/components";

export default function TimeFieldIsDisabled() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <TimeField defaultValue={parseTime("14:30")} isDisabled>
        <Label>Daily reminder</Label>
        <DateInput />
      </TimeField>
    </div>
  );
}
