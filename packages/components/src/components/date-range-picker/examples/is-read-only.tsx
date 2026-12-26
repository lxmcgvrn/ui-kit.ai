"use client";

import { parseDate } from "@internationalized/date";
import {
  DateInput,
  DateRangePicker,
  DateRangePickerButton,
  DateRangePickerSeparator,
  Description,
  FieldGroup,
  Label,
  Popover,
  PopoverDialog,
  RangeCalendar,
} from "@ui-kit.ai/components";

export default function DateRangePickerIsReadOnly() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <DateRangePicker
        defaultValue={{
          end: parseDate("2026-06-18"),
          start: parseDate("2026-06-09"),
        }}
        isReadOnly
      >
        <Label>Release dates</Label>
        <FieldGroup>
          <DateInput slot="start" />
          <DateRangePickerSeparator />
          <DateInput slot="end" />
          <DateRangePickerButton />
        </FieldGroup>
        <Description>
          Only show changes released between these dates.
        </Description>
        <Popover>
          <PopoverDialog className="p-2">
            <RangeCalendar />
          </PopoverDialog>
        </Popover>
      </DateRangePicker>
    </div>
  );
}
