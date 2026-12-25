"use client";

import type { CalendarDate } from "@internationalized/date";
import type { Ref } from "react";

import { Field, handleSubmit, useForm } from "@formisch/react";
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
import * as v from "valibot";

interface ReleaseDates {
  end: CalendarDate;
  start: CalendarDate;
}

const schema = v.object({
  dates: v.pipe(
    v.custom<ReleaseDates>(
      (dates) => dates !== undefined,
      "Enter a start and an end date",
    ),
    v.check(
      ({ end, start }) => end.compare(start) >= 0,
      "Choose an end date after the start date",
    ),
  ),
});

export default function DateRangePickerWithFormisch({
  onSubmit,
}: {
  onSubmit?: (values: { dates: ReleaseDates }) => void;
}) {
  const form = useForm({ schema });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit(form, (output) => onSubmit?.(output))}
      validationBehavior="aria"
    >
      <Field of={form} path={["dates"]}>
        {(field) => (
          <DateRangePicker
            isInvalid={field.errors !== null}
            isRequired
            onBlur={field.props.onBlur}
            onChange={(dates) => field.onChange(dates ?? undefined)}
            onFocus={field.props.onFocus}
            value={field.input ?? null}
          >
            <Label>Release dates</Label>
            <FieldGroup>
              {/* Formisch focuses the element in its ref, so give it a control, not the field. */}
              {/* Its type expects a form control, but Formisch only focuses it, so `DateInput` works. */}
              <DateInput
                ref={field.props.ref as Ref<HTMLDivElement>}
                slot="start"
              />
              <DateRangePickerSeparator />
              <DateInput slot="end" />
              <DateRangePickerButton />
            </FieldGroup>
            <FieldError>{field.errors?.[0]}</FieldError>
            <Popover>
              <PopoverDialog className="p-2">
                <RangeCalendar />
              </PopoverDialog>
            </Popover>
          </DateRangePicker>
        )}
      </Field>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}
