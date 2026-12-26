"use client";

import {
  type CalendarDate,
  DateFormatter,
  endOfMonth,
  getLocalTimeZone,
  parseDate,
  startOfMonth,
  startOfYear,
  today,
} from "@internationalized/date";
import {
  Button,
  DateInput,
  DateRangePicker,
  DateRangePickerButton,
  DateRangePickerSeparator,
  FieldGroup,
  Label,
  ListBox,
  Popover,
  PopoverDialog,
  RangeCalendar,
} from "@ui-kit.ai/components";
import { useState } from "react";
import { useLocale } from "react-aria-components";

interface Range {
  end: CalendarDate;
  start: CalendarDate;
}

export default function DateRangePickerPresets() {
  const [range, setRange] = useState<null | Range>({
    end: parseDate("2026-06-18"),
    start: parseDate("2026-06-09"),
  });

  return (
    <div className="w-full max-w-sm" data-example-layout>
      <DateRangePicker onChange={setRange} value={range}>
        <Label>Release dates</Label>
        <FieldGroup>
          <DateInput slot="start" />
          <DateRangePickerSeparator />
          <DateInput slot="end" />
          <DateRangePickerButton />
        </FieldGroup>
        <Popover>
          <PopoverDialog className="flex flex-col p-0">
            <DraftRange defaultValue={range} onApply={setRange} />
          </PopoverDialog>
        </Popover>
      </DateRangePicker>
    </div>
  );
}

/**
 * Keeps the picked dates to itself until a user applies them.
 */
function DraftRange({
  defaultValue,
  onApply,
}: {
  defaultValue: null | Range;
  onApply: (range: null | Range) => void;
}) {
  const [range, setRange] = useState(defaultValue);
  const presets = getPresets();
  const selected = presets.find(
    ({ value }) =>
      range?.start.compare(value.start) === 0 &&
      range.end.compare(value.end) === 0,
  );

  return (
    <>
      <div className="flex min-h-0 overflow-auto max-md:flex-col">
        <ListBox
          aria-label="Quick picks"
          className="px-2 py-3"
          disallowEmptySelection
          items={[{ id: "presets", items: presets, textValue: "Quick picks" }]}
          onSelectionChange={(keys) => {
            const [key] = keys;
            setRange(presets.find(({ id }) => id === key)?.value ?? range);
          }}
          selectedKeys={selected == null ? [] : [selected.id]}
          selectionMode="single"
        />
        {/* Without a slot, it doesn't change the picker's own value. */}
        <RangeCalendar
          aria-label="Release dates"
          autoFocus
          className="my-3 mr-4 ml-5"
          onChange={setRange}
          slot={null}
          value={range}
        />
      </div>
      <div className="border-lo-contrast flex justify-end gap-2 border-t px-4 py-3">
        <RangeText range={range} />
        <Button slot="close" variant="secondary">
          Cancel
        </Button>
        <Button
          onPress={() => {
            onApply(range);
          }}
          slot="close"
        >
          Apply
        </Button>
      </div>
    </>
  );
}

function getPresets() {
  const end = today(getLocalTimeZone());
  const lastMonth = end.subtract({ months: 1 });

  return [
    {
      id: "7-days",
      textValue: "Last 7 days",
      value: { end, start: end.subtract({ days: 6 }) },
    },
    {
      id: "30-days",
      textValue: "Last 30 days",
      value: { end, start: end.subtract({ days: 29 }) },
    },
    {
      id: "this-month",
      textValue: "This month",
      value: { end, start: startOfMonth(end) },
    },
    {
      id: "last-month",
      textValue: "Last month",
      value: { end: endOfMonth(lastMonth), start: startOfMonth(lastMonth) },
    },
    {
      id: "this-year",
      textValue: "This year",
      value: { end, start: startOfYear(end) },
    },
  ];
}

/**
 * The dates in full, as a range can be longer than the month in view.
 */
function RangeText({ range }: { range: null | Range }) {
  const { locale } = useLocale();

  if (range == null) {
    return null;
  }

  const formatter = new DateFormatter(locale, {
    dateStyle: "medium",
    timeZone: "UTC",
  });

  return (
    <p className="text-lo-contrast mr-auto ml-1.5 self-center text-sm max-md:hidden">
      {formatter.formatRange(
        range.start.toDate("UTC"),
        range.end.toDate("UTC"),
      )}
    </p>
  );
}
