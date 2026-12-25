"use client";

import { parseDateTime } from "@internationalized/date";
import {
  Calendar,
  DateInput,
  DatePicker,
  DatePickerButton,
  FieldGroup,
  Label,
  Popover,
  PopoverDialog,
} from "@ui-kit.ai/components";

export default function DatePickerDateAndTime() {
  return (
    <DatePicker
      className="max-w-sm"
      defaultValue={parseDateTime("2026-06-18T14:30")}
    >
      <Label>Release date</Label>
      <FieldGroup>
        <DateInput />
        <DatePickerButton />
      </FieldGroup>
      <Popover>
        <PopoverDialog>
          <Calendar />
        </PopoverDialog>
      </Popover>
    </DatePicker>
  );
}
