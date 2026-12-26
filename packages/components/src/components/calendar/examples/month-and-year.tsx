"use client";

import type { ComponentProps } from "react";

import { parseDate } from "@internationalized/date";
import {
  Calendar,
  CalendarGrid,
  Select,
  SelectButton,
} from "@ui-kit.ai/components";
import {
  CalendarMonthPicker as RACCalendarMonthPicker,
  CalendarYearPicker as RACCalendarYearPicker,
} from "react-aria-components";

type PickerProps = Parameters<
  ComponentProps<
    typeof RACCalendarMonthPicker | typeof RACCalendarYearPicker
  >["children"]
>[0];

export default function CalendarMonthAndYear() {
  return (
    <Calendar
      aria-label="Birthday"
      defaultValue={parseDate("1994-06-18")}
      maxValue={parseDate("2026-06-18")}
    >
      <div className="mb-2 flex gap-2">
        <RACCalendarMonthPicker format="short">
          {(props) => <PickerSelect {...props} />}
        </RACCalendarMonthPicker>
        <RACCalendarYearPicker>
          {(props) => <PickerSelect {...props} />}
        </RACCalendarYearPicker>
      </div>
      <CalendarGrid className="*:[caption]:sr-only" />
    </Calendar>
  );
}

function PickerSelect({ items, onChange, value, ...props }: PickerProps) {
  return (
    <Select
      {...props}
      items={items.map(({ formatted, id }) => ({
        id: String(id),
        textValue: formatted,
      }))}
      onChange={(id) => {
        onChange(Number(id));
      }}
      value={String(value)}
    >
      <SelectButton />
    </Select>
  );
}
