"use client";

import type { Time } from "@internationalized/date";

import {
  Button,
  DateInput,
  FieldError,
  Form,
  Label,
  TimeField,
} from "@ui-kit.ai/components";
import { useFormik } from "formik";
import { useRef } from "react";

export default function TimeFieldWithFormik({
  onSubmit,
}: {
  onSubmit?: (values: { time: null | Time }) => void;
}) {
  const control = useRef<HTMLDivElement>(null);
  const formik = useFormik({
    initialValues: { time: null as null | Time },
    onSubmit: (values) => onSubmit?.(values),
    validate,
  });
  const { error, touched } = formik.getFieldMeta("time");

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        formik.handleSubmit(event);
        // Formik doesn't move focus, and sets its errors after this handler, so validate again.
        if (validate(formik.values).time !== undefined) {
          control.current?.focus();
        }
      }}
      validationBehavior="aria"
    >
      <TimeField
        isInvalid={touched && error !== undefined}
        isRequired
        name="time"
        onChange={(value) => formik.setFieldValue("time", value)}
        value={formik.values.time}
      >
        <Label>Daily reminder</Label>
        <DateInput ref={control} />
        <FieldError>{error}</FieldError>
      </TimeField>
      <Button type="submit" variant="primary">
        Save
      </Button>
    </Form>
  );
}

function validate(values: { time: null | Time }) {
  return values.time !== null ? {} : { time: "Enter a time" };
}
