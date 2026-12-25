"use client";

import type { Ref } from "react";

import { Field, handleSubmit, useForm } from "@formisch/react";
import { Time } from "@internationalized/date";
import {
  Button,
  DateInput,
  FieldError,
  Form,
  Label,
  TimeField,
} from "@ui-kit.ai/components";
import * as v from "valibot";

const schema = v.object({
  time: v.instance(Time, "Enter a time"),
});

export default function TimeFieldWithFormisch({
  onSubmit,
}: {
  onSubmit?: (values: { time: Time }) => void;
}) {
  const form = useForm({ schema });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit(form, (output) => onSubmit?.(output))}
      validationBehavior="aria"
    >
      <Field of={form} path={["time"]}>
        {(field) => (
          <TimeField
            isInvalid={field.errors !== null}
            isRequired
            name={field.props.name}
            onBlur={field.props.onBlur}
            onChange={(time) => field.onChange(time ?? undefined)}
            onFocus={field.props.onFocus}
            value={field.input ?? null}
          >
            <Label>Daily reminder</Label>
            {/* Formisch focuses the element in its ref, so give it the control, not the field. */}
            {/* Its type expects a form control, but Formisch only focuses it, so `DateInput` works. */}
            <DateInput ref={field.props.ref as Ref<HTMLDivElement>} />
            <FieldError>{field.errors?.[0]}</FieldError>
          </TimeField>
        )}
      </Field>
      <Button type="submit" variant="primary">
        Save
      </Button>
    </Form>
  );
}
