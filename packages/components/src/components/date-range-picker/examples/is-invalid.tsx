"use client";

import { parseDate } from "@internationalized/date";
import {
  DateInput,
  DateRangePicker,
  DateRangePickerButton,
  DateRangePickerSeparator,
  FieldError,
  FieldGroup,
  Label,
  Popover,
  PopoverDialog,
  RangeCalendar,
} from "@ui-kit.ai/components";

export default function DateRangePickerIsInvalid() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <DateRangePicker
        defaultValue={{
          end: parseDate("2026-06-02"),
          start: parseDate("2026-06-09"),
        }}
        isInvalid
      >
        <Label>Release dates</Label>
        <FieldGroup>
          <DateInput slot="start" />
          <DateRangePickerSeparator />
          <DateInput slot="end" />
          <DateRangePickerButton />
        </FieldGroup>
        <FieldError>Choose an end date after the start date.</FieldError>
        <Popover>
          <PopoverDialog className="p-2">
            <RangeCalendar />
          </PopoverDialog>
        </Popover>
      </DateRangePicker>
    </div>
  );
}
