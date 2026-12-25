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
      <DatePicker defaultValue={parseDate("2026-06-07")} isInvalid>
        <Label>Release date</Label>
        <FieldGroup>
          <DateInput />
          <DatePickerButton />
        </FieldGroup>
        <FieldError>Choose a weekday.</FieldError>
        <Popover>
          <PopoverDialog className="p-2">
            <Calendar />
          </PopoverDialog>
        </Popover>
      </DatePicker>
    </div>
  );
}
