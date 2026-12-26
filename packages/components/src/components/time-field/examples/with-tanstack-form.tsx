"use client";

import type { Time } from "@internationalized/date";

import { revalidateLogic, useForm } from "@tanstack/react-form";
import {
  Button,
  DateInput,
  FieldError,
  Form,
  Label,
  TimeField,
} from "@ui-kit.ai/components";
import { useRef } from "react";

export default function TimeFieldWithTanStackForm({
  onSubmit,
}: {
  onSubmit?: (values: { time: null | Time }) => void;
}) {
  const control = useRef<HTMLDivElement>(null);
  const form = useForm({
    defaultValues: { time: null as null | Time },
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
        name="time"
        validators={{
          onDynamic: ({ value }) =>
            value !== null ? undefined : "Enter a time",
        }}
      >
        {(field) => (
          <TimeField
            isInvalid={!field.state.meta.isValid}
            isRequired
            name={field.name}
            onBlur={field.handleBlur}
            onChange={field.handleChange}
            value={field.state.value}
          >
            <Label>Daily reminder</Label>
            <DateInput ref={control} />
            <FieldError>{field.state.meta.errors[0]}</FieldError>
          </TimeField>
        )}
      </form.Field>
      <Button type="submit" variant="primary">
        Save
      </Button>
    </Form>
  );
}
