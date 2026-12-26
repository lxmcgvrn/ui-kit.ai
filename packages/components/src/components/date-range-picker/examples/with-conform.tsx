"use client";

import { BaseControl, useControl, useForm } from "@conform-to/react/future";
import { coerceFormValue } from "@conform-to/valibot/future";
import { type CalendarDate, parseDate } from "@internationalized/date";
import {
  Button,
  DateInput,
  DateRangePicker,
  DateRangePickerButton,
  DateRangePickerSeparator,
  FieldError,
  FieldGroup,
  Form,
  Label,
  Popover,
  PopoverDialog,
  RangeCalendar,
} from "@ui-kit.ai/components";
import { useRef } from "react";
import * as v from "valibot";

interface ReleaseDates {
  end: CalendarDate;
  start: CalendarDate;
}

const schema = coerceFormValue(
  v.object({
    dates: v.pipe(
      v.string("Enter a start and an end date"),
      v.transform(parseDates),
      v.check(
        ({ end, start }) => end.compare(start) >= 0,
        "Choose an end date after the start date",
      ),
    ),
  }),
);

export default function DateRangePickerWithConform({
  onSubmit,
}: {
  onSubmit?: (values: { dates: ReleaseDates }) => void;
}) {
  const { fields, form } = useForm(schema, {
    onSubmit: (event, { value }) => {
      event.preventDefault();
      onSubmit?.(value);
    },
    shouldRevalidate: "onInput",
  });
  const control = useRef<HTMLDivElement>(null);
  const { blur, change, register, value } = useControl({
    onFocus: () => control.current?.focus(),
  });

  return (
    <Form {...form.props} className="w-full max-w-sm" validationBehavior="aria">
      {/* React Aria sets these dates without an input event, so Conform reads a named base control in their place. */}
      <BaseControl defaultValue="" name={fields.dates.name} ref={register} />
      <DateRangePicker
        isInvalid={!fields.dates.valid}
        isRequired
        onBlur={blur}
        onChange={(dates) =>
          change(dates === null ? null : `${dates.start}/${dates.end}`)
        }
        value={value === undefined || value === "" ? null : parseDates(value)}
      >
        <Label>Release dates</Label>
        <FieldGroup>
          <DateInput ref={control} slot="start" />
          <DateRangePickerSeparator />
          <DateInput slot="end" />
          <DateRangePickerButton />
        </FieldGroup>
        <FieldError>{fields.dates.errors}</FieldError>
        <Popover>
          <PopoverDialog className="p-2">
            <RangeCalendar />
          </PopoverDialog>
        </Popover>
      </DateRangePicker>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}

// Conform reads a form's text, so both dates are kept as one string, such as "2026-06-09/2026-06-18".
function parseDates(dates: string): ReleaseDates {
  const [start = "", end = ""] = dates.split("/");
  return { end: parseDate(end), start: parseDate(start) };
}
