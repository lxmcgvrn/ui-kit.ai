"use client";

import {
  type CalendarDateTime,
  getLocalTimeZone,
  isSameDay,
  parseDateTime,
  Time,
  toCalendarDateTime,
  today,
} from "@internationalized/date";
import {
  Calendar,
  DateInput,
  DatePicker,
  DatePickerButton,
  FieldGroup,
  Label,
  Popover,
  PopoverDialog,
  ToggleButton,
  ToggleButtonGroup,
} from "@ui-kit.ai/components";
import { useState } from "react";

export default function DatePickerPresets() {
  const [date, setDate] = useState<CalendarDateTime | null>(
    parseDateTime("2026-06-18T17:00"),
  );

  return (
    <div className="w-full max-w-sm" data-example-layout>
      <DatePicker granularity="minute" onChange={setDate} value={date}>
        <Label>Due date</Label>
        <FieldGroup>
          <DateInput />
          <DatePickerButton />
        </FieldGroup>
        <Popover>
          <PopoverDialog className="p-2">
            <Calendar />
            <Presets onChange={setDate} value={date} />
          </PopoverDialog>
        </Popover>
      </DatePicker>
    </div>
  );
}

function Presets({
  onChange,
  value,
}: {
  onChange: (date: CalendarDateTime) => void;
  value: CalendarDateTime | null;
}) {
  const start = today(getLocalTimeZone());
  const presets = [
    { date: start, id: "today", label: "Today" },
    { date: start.add({ days: 1 }), id: "1-day", label: "+1 day" },
    { date: start.add({ days: 7 }), id: "7-days", label: "+7 days" },
  ];

  return (
    <ToggleButtonGroup
      aria-label="Quick picks"
      className="mt-2 w-full"
      disallowEmptySelection
      onSelectionChange={(keys) => {
        const preset = presets.find(({ id }) => keys.has(id));
        if (preset != null) {
          // Keeps the time a user has set.
          onChange(toCalendarDateTime(preset.date, value ?? new Time(17)));
        }
      }}
      selectedKeys={presets
        .filter(({ date }) => value != null && isSameDay(value, date))
        .map(({ id }) => id)}
    >
      {presets.map(({ id, label }) => (
        <ToggleButton className="flex-auto px-2" id={id} key={id}>
          {label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
