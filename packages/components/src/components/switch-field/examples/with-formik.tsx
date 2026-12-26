"use client";

import {
  Button,
  FieldError,
  Form,
  SwitchButton,
  SwitchField,
} from "@ui-kit.ai/components";
import { useFormik } from "formik";
import { useRef } from "react";

export default function SwitchFieldWithFormik({
  onSubmit,
}: {
  onSubmit?: (values: { automaticUpdates: boolean }) => void;
}) {
  const control = useRef<HTMLInputElement>(null);
  const formik = useFormik({
    initialValues: { automaticUpdates: false },
    onSubmit: (values) => onSubmit?.(values),
    validate,
  });
  const { error, touched } = formik.getFieldMeta("automaticUpdates");

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        formik.handleSubmit(event);
        // Formik doesn't move focus, and sets its errors after this handler, so validate again.
        if (validate(formik.values).automaticUpdates !== undefined) {
          control.current?.focus();
        }
      }}
      validationBehavior="aria"
    >
      <SwitchField
        inputRef={control}
        isInvalid={touched && error !== undefined}
        isRequired
        isSelected={formik.values.automaticUpdates}
        name="automaticUpdates"
        onChange={(value) => formik.setFieldValue("automaticUpdates", value)}
      >
        <SwitchButton>Automatic updates</SwitchButton>
        <FieldError>{error}</FieldError>
      </SwitchField>
      <Button type="submit" variant="primary">
        Save
      </Button>
    </Form>
  );
}

function validate(values: { automaticUpdates: boolean }) {
  return values.automaticUpdates
    ? {}
    : { automaticUpdates: "Your team requires automatic updates" };
}
