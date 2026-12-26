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
import { Controller, useForm } from "react-hook-form";

export default function TimeFieldWithReactHookForm({
  onSubmit,
}: {
  onSubmit?: (values: { time: null | Time }) => void;
}) {
  const { control, handleSubmit } = useForm({
    defaultValues: { time: null as null | Time },
  });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit((values) => onSubmit?.(values))}
      validationBehavior="aria"
    >
      <Controller
        control={control}
        name="time"
        render={({
          field: { name, onBlur, onChange, ref, value },
          fieldState,
        }) => (
          <TimeField
            isInvalid={fieldState.invalid}
            isRequired
            name={name}
            onBlur={onBlur}
            onChange={onChange}
            value={value}
          >
            <Label>Daily reminder</Label>
            {/* React Hook Form focuses the element in its ref, so give it the control, not the field. */}
            <DateInput ref={ref} />
            <FieldError>{fieldState.error?.message}</FieldError>
          </TimeField>
        )}
        rules={{ required: "Enter a time" }}
      />
      <Button type="submit" variant="primary">
        Save
      </Button>
    </Form>
  );
}
