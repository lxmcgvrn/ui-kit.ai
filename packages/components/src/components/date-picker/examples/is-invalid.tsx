"use client";

import { parseDate } from "@internationalized/date";
import {
  Calendar,
  DateInput,
  DatePicker,
  DatePickerButton,
  FieldError,
  FieldGroup,
  Label,
  Popover,
  PopoverDialog,
} from "@ui-kit.ai/components";

export default function DatePickerIsInvalid() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <DatePicker
        defaultValue={parseDate("2026-06-09")}
        isInvalid
        minValue={parseDate("2026-06-15")}
      >
        <Label>Release date</Label>
        <FieldGroup>
          <DateInput />
          <DatePickerButton />
        </FieldGroup>
        <FieldError>Choose a date from June 15, 2026.</FieldError>
        <Popover>
          <PopoverDialog className="p-2">
            <Calendar />
          </PopoverDialog>
        </Popover>
      </DatePicker>
    </div>
  );
}
