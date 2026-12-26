"use client";

import type { CalendarDate } from "@internationalized/date";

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
import { useFormik } from "formik";
import { useRef } from "react";

interface ReleaseDates {
  end: CalendarDate;
  start: CalendarDate;
}

export default function DateRangePickerWithFormik({
  onSubmit,
}: {
  onSubmit?: (values: { dates: null | ReleaseDates }) => void;
}) {
  const control = useRef<HTMLDivElement>(null);
  const formik = useFormik({
    initialValues: { dates: null as null | ReleaseDates },
    onSubmit: (values) => onSubmit?.(values),
    validate,
  });
  const { error, touched } = formik.getFieldMeta("dates");

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        formik.handleSubmit(event);
        // Formik doesn't move focus, and sets its errors after this handler, so validate again.
        if (validate(formik.values).dates !== undefined) {
          control.current?.focus();
        }
      }}
      validationBehavior="aria"
    >
      <DateRangePicker
        isInvalid={touched && error !== undefined}
        isRequired
        onChange={(value) => formik.setFieldValue("dates", value)}
        value={formik.values.dates}
      >
        <Label>Release dates</Label>
        <FieldGroup>
          <DateInput ref={control} slot="start" />
          <DateRangePickerSeparator />
          <DateInput slot="end" />
          <DateRangePickerButton />
        </FieldGroup>
        <FieldError>{error}</FieldError>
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

function validate({ dates }: { dates: null | ReleaseDates }) {
  if (dates === null) {
    return { dates: "Enter a start and an end date" };
  }
  if (dates.end.compare(dates.start) < 0) {
    return { dates: "Choose an end date after the start date" };
  }
  return {};
}
