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
    <div className="w-full max-w-sm" data-example-layout>
      <DatePicker defaultValue={parseDate("2026-06-18")} isDisabled>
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
