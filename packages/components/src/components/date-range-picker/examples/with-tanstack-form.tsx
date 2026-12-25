"use client";

import type { CalendarDate } from "@internationalized/date";

import { revalidateLogic, useForm } from "@tanstack/react-form";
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

interface ReleaseDates {
  end: CalendarDate;
  start: CalendarDate;
}

export default function DateRangePickerWithTanStackForm({
  onSubmit,
}: {
  onSubmit?: (values: { dates: null | ReleaseDates }) => void;
}) {
  const control = useRef<HTMLDivElement>(null);
  const form = useForm({
    defaultValues: { dates: null as null | ReleaseDates },
    onSubmit: ({ value }) => onSubmit?.(value),
    // TanStack Form doesn't move focus, so focus the control when a submit fails.
    onSubmitInvalid: () => control.current?.focus(),
    validationLogic: revalidateLogic(),
  });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
      validationBehavior="aria"
    >
      <form.Field
        name="dates"
        validators={{ onDynamic: ({ value }) => validateDates(value) }}
      >
        {(field) => (
          <DateRangePicker
            isInvalid={!field.state.meta.isValid}
            isRequired
            onBlur={field.handleBlur}
            onChange={field.handleChange}
            value={field.state.value}
          >
            <Label>Release dates</Label>
            <FieldGroup>
              <DateInput ref={control} slot="start" />
              <DateRangePickerSeparator />
              <DateInput slot="end" />
              <DateRangePickerButton />
            </FieldGroup>
            <FieldError>{field.state.meta.errors[0]}</FieldError>
            <Popover>
              <PopoverDialog className="p-2">
                <RangeCalendar />
              </PopoverDialog>
            </Popover>
          </DateRangePicker>
        )}
      </form.Field>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}

function validateDates(dates: null | ReleaseDates) {
  if (dates === null) {
    return "Enter a start and an end date";
  }
  if (dates.end.compare(dates.start) < 0) {
    return "Choose an end date after the start date";
  }
  return undefined;
}
