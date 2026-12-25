"use client";

import type { CalendarDate } from "@internationalized/date";

import {
  Button,
  Calendar,
  DateInput,
  DatePicker,
  DatePickerButton,
  FieldError,
  FieldGroup,
  Form,
  Label,
  Popover,
  PopoverDialog,
} from "@ui-kit.ai/components";
import { useFormik } from "formik";
import { useRef } from "react";

export default function DatePickerWithFormik({
  onSubmit,
}: {
  onSubmit?: (values: { date: CalendarDate | null }) => void;
}) {
  const control = useRef<HTMLDivElement>(null);
  const formik = useFormik({
    initialValues: { date: null as CalendarDate | null },
    onSubmit: (values) => onSubmit?.(values),
    validate,
  });
  const { error, touched } = formik.getFieldMeta("date");

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        formik.handleSubmit(event);
        // Formik doesn't move focus, and sets its errors after this handler, so validate again.
        if (validate(formik.values).date !== undefined) {
          control.current?.focus();
        }
      }}
      validationBehavior="aria"
    >
      <DatePicker
        isInvalid={touched && error !== undefined}
        isRequired
        name="date"
        onChange={(value) => formik.setFieldValue("date", value)}
        value={formik.values.date}
      >
        <Label>Release date</Label>
        <FieldGroup>
          <DateInput ref={control} />
          <DatePickerButton />
        </FieldGroup>
        <FieldError>{error}</FieldError>
        <Popover>
          <PopoverDialog className="p-2">
            <Calendar />
          </PopoverDialog>
        </Popover>
      </DatePicker>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}

function validate(values: { date: CalendarDate | null }) {
  return values.date !== null ? {} : { date: "Enter a release date" };
}
