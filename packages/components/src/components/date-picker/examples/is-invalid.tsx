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
    <DatePicker
      className="max-w-sm"
      defaultValue={parseDate("2026-06-07")}
      isInvalid
    >
      <Label>Release date</Label>
      <FieldGroup>
        <DateInput />
        <DatePickerButton />
      </FieldGroup>
      <FieldError>Choose a weekday.</FieldError>
      <Popover>
        <PopoverDialog>
          <Calendar />
        </PopoverDialog>
      </Popover>
    </DatePicker>
  );
}
