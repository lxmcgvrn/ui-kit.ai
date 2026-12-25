"use client";

import { parseDate } from "@internationalized/date";
import {
  Calendar,
  DateInput,
  DatePicker,
  DatePickerButton,
  Description,
  FieldGroup,
  Label,
  Popover,
  PopoverDialog,
} from "@ui-kit.ai/components";

export default function DatePickerDefault() {
  return (
    <DatePicker className="max-w-sm" defaultValue={parseDate("2026-06-18")}>
      <Label>Release date</Label>
      <FieldGroup>
        <DateInput />
        <DatePickerButton />
      </FieldGroup>
      <Description>When the package is published to npm.</Description>
      <Popover>
        <PopoverDialog>
          <Calendar />
        </PopoverDialog>
      </Popover>
    </DatePicker>
  );
}
