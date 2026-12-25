"use client";

import { BaseControl, useControl, useForm } from "@conform-to/react/future";
import { coerceFormValue } from "@conform-to/valibot/future";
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
import { useRef } from "react";
import * as v from "valibot";

const schema = coerceFormValue(
  v.object({ copies: v.number("Enter how many copies") }),
);

export default function NumberFieldWithConform({
  onSubmit,
}: {
  onSubmit?: (values: { copies: number }) => void;
}) {
  const { fields, form } = useForm(schema, {
    onSubmit: (event, { value }) => {
      event.preventDefault();
      onSubmit?.(value);
    },
    shouldRevalidate: "onInput",
  });
  const control = useRef<HTMLInputElement>(null);
  const { blur, change, register, value } = useControl({
    onFocus: () => control.current?.focus(),
  });

  return (
    <Form {...form.props} className="w-full max-w-sm" validationBehavior="aria">
      {/* React Aria sets this value without an input event, so Conform reads a named base control in its place. */}
      <BaseControl defaultValue="" name={fields.copies.name} ref={register} />
      <NumberField
        isInvalid={!fields.copies.valid}
        isRequired
        onBlur={blur}
        onChange={(copies) =>
          change(Number.isNaN(copies) ? "" : copies.toString())
        }
        value={Number.parseFloat(value ?? "")}
      >
        <Label>Copies</Label>
        <FieldGroup>
          <Input ref={control} />
          <NumberFieldDecrementButton />
          <NumberFieldIncrementButton />
        </FieldGroup>
        <FieldError>{fields.copies.errors}</FieldError>
      </NumberField>
      <Button type="submit" variant="primary">
        Print
      </Button>
    </Form>
  );
}
