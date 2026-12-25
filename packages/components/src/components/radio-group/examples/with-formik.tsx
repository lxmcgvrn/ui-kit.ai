"use client";

import {
  Button,
  FieldError,
  Form,
  Label,
  RadioButton,
  RadioField,
  RadioGroup,
} from "@ui-kit.ai/components";
import { useFormik } from "formik";
import { useRef } from "react";

export default function RadioGroupWithFormik({
  onSubmit,
}: {
  onSubmit?: (values: { release: null | string }) => void;
}) {
  const control = useRef<HTMLInputElement>(null);
  const formik = useFormik({
    initialValues: { release: null as null | string },
    onSubmit: (values) => onSubmit?.(values),
    validate,
  });
  const { error, touched } = formik.getFieldMeta("release");

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        formik.handleSubmit(event);
        // Formik doesn't move focus, and sets its errors after this handler, so validate again.
        if (validate(formik.values).release !== undefined) {
          control.current?.focus();
        }
      }}
      validationBehavior="aria"
    >
      <RadioGroup
        isInvalid={touched && error !== undefined}
        isRequired
        name="release"
        onChange={(value) => formik.setFieldValue("release", value)}
        value={formik.values.release}
      >
        <Label>Release type</Label>
        <RadioField inputRef={control} value="patch">
          <RadioButton>Patch</RadioButton>
        </RadioField>
        <RadioField value="minor">
          <RadioButton>Minor</RadioButton>
        </RadioField>
        <RadioField value="major">
          <RadioButton>Major</RadioButton>
        </RadioField>
        <FieldError>{error}</FieldError>
      </RadioGroup>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}

function validate(values: { release: null | string }) {
  return values.release !== null ? {} : { release: "Choose a release type" };
}
