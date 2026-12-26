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
    <div className="w-full max-w-sm" data-example-layout>
      <DatePicker defaultValue={parseDateTime("2026-06-18T14:30")}>
        <Label>Release date</Label>
        <FieldGroup>
          <DateInput />
          <DatePickerButton />
        </FieldGroup>
        <Popover>
          <PopoverDialog className="p-2">
            <Calendar />
          </PopoverDialog>
        </Popover>
      </DatePicker>
    </div>
  );
}
