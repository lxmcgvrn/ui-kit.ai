"use client";

import { BaseControl, useControl, useForm } from "@conform-to/react/future";
import { coerceFormValue } from "@conform-to/valibot/future";
import { parseTime, type Time } from "@internationalized/date";
import {
  Button,
  DateInput,
  FieldError,
  Form,
  Label,
  TimeField,
} from "@ui-kit.ai/components";
import { useRef } from "react";
import * as v from "valibot";

const schema = coerceFormValue(
  v.object({
    time: v.pipe(v.string("Enter a time"), v.transform(parseTime)),
  }),
);

export default function TimeFieldWithConform({
  onSubmit,
}: {
  onSubmit?: (values: { time: Time }) => void;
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
      {/* React Aria sets this value without an input event, so Conform reads a named base control in its place. */}
      <BaseControl defaultValue="" name={fields.time.name} ref={register} />
      <TimeField
        isInvalid={!fields.time.valid}
        isRequired
        onBlur={blur}
        onChange={(time) => change(time?.toString() ?? null)}
        value={value === undefined || value === "" ? null : parseTime(value)}
      >
        <Label>Daily reminder</Label>
        <DateInput ref={control} />
        <FieldError>{fields.time.errors}</FieldError>
      </TimeField>
      <Button type="submit" variant="primary">
        Save
      </Button>
    </Form>
  );
}
