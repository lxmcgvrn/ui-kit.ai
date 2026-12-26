"use client";

import { parseDate } from "@internationalized/date";
import {
  DateInput,
  DatePickerButton,
  DateRangePicker,
  DateRangePickerSeparator,
  Description,
  FieldError,
  FieldGroup,
  Label,
  Popover,
  PopoverDialog,
  RangeCalendar,
} from "@ui-kit.ai/components";

export default function DateRangePickerMinMax() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <DateRangePicker
        defaultValue={{
          end: parseDate("2026-06-18"),
          start: parseDate("2026-06-09"),
        }}
        maxValue={parseDate("2026-06-26")}
        minValue={parseDate("2026-06-08")}
      >
        <Label>Release dates</Label>
        <FieldGroup>
          <DateInput slot="start" />
          <DateRangePickerSeparator />
          <DateInput slot="end" />
          <DatePickerButton />
        </FieldGroup>
        <Description>Between June 8 and June 26, 2026.</Description>
        <FieldError />
        <Popover>
          <PopoverDialog className="p-2">
            <RangeCalendar />
          </PopoverDialog>
        </Popover>
      </DateRangePicker>
    </div>
  );
}
