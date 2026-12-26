"use client";

import { parseDate } from "@internationalized/date";
import {
  Calendar,
  DateInput,
  DatePicker,
  DatePickerButton,
  Description,
  FieldError,
  FieldGroup,
  Label,
  Popover,
  PopoverDialog,
} from "@ui-kit.ai/components";

export default function DatePickerMinMax() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <DatePicker
        defaultValue={parseDate("2026-06-18")}
        maxValue={parseDate("2026-06-26")}
        minValue={parseDate("2026-06-08")}
      >
        <Label>Release date</Label>
        <FieldGroup>
          <DateInput />
          <DatePickerButton />
        </FieldGroup>
        <Description>Between June 8 and June 26, 2026.</Description>
        <FieldError />
        <Popover>
          <PopoverDialog className="p-2">
            <Calendar />
          </PopoverDialog>
        </Popover>
      </DatePicker>
    </div>
  );
}
