"use client";

import { parseTime } from "@internationalized/date";
import {
  DateInput,
  Description,
  Label,
  TimeField,
} from "@ui-kit.ai/components";

export default function TimeFieldDefault() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <TimeField defaultValue={parseTime("14:30")}>
        <Label>Daily reminder</Label>
        <DateInput />
        <Description>In the time zone of your computer.</Description>
      </TimeField>
    </div>
  );
}
