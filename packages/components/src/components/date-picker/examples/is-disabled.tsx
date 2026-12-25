"use client";

import { parseDate } from "@internationalized/date";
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

export default function DatePickerIsDisabled() {
  return (
    <DatePicker
      className="max-w-sm"
      defaultValue={parseDate("2026-06-18")}
      isDisabled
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
