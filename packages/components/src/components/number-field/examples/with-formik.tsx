"use client";

import {
  Button,
  FieldError,
  FieldGroup,
  Form,
  Input,
  Label,
  NumberField,
  NumberFieldDecrementButton,
  NumberFieldIncrementButton,
} from "@ui-kit.ai/components";
import { useFormik } from "formik";
import { useRef } from "react";

export default function NumberFieldWithFormik({
  onSubmit,
}: {
  onSubmit?: (values: { copies: number }) => void;
}) {
  const control = useRef<HTMLInputElement>(null);
  const formik = useFormik({
    initialValues: { copies: Number.NaN },
    onSubmit: (values) => onSubmit?.(values),
    validate,
  });
  const { error, touched } = formik.getFieldMeta("copies");

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        formik.handleSubmit(event);
        // Formik doesn't move focus, and sets its errors after this handler, so validate again.
        if (validate(formik.values).copies !== undefined) {
          control.current?.focus();
        }
      }}
      validationBehavior="aria"
    >
      <NumberField
        isInvalid={touched && error !== undefined}
        isRequired
        name="copies"
        onChange={(value) => formik.setFieldValue("copies", value)}
        value={formik.values.copies}
      >
        <Label>Copies</Label>
        <FieldGroup>
          <Input ref={control} />
          <NumberFieldDecrementButton />
          <NumberFieldIncrementButton />
        </FieldGroup>
        <FieldError>{error}</FieldError>
      </NumberField>
      <Button type="submit" variant="primary">
        Print
      </Button>
    </Form>
  );
}

function validate(values: { copies: number }) {
  return Number.isNaN(values.copies) ? { copies: "Enter how many copies" } : {};
}
