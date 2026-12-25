"use client";

import type { CalendarDate } from "@internationalized/date";

import {
  Button,
  DateField,
  DateInput,
  FieldError,
  Form,
  Label,
} from "@ui-kit.ai/components";
import { Controller, useForm } from "react-hook-form";

export default function DateFieldWithReactHookForm({
  onSubmit,
}: {
  onSubmit?: (values: { date: CalendarDate | null }) => void;
}) {
  const { control, handleSubmit } = useForm({
    defaultValues: { date: null as CalendarDate | null },
  });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit((values) => onSubmit?.(values))}
      validationBehavior="aria"
    >
      <Controller
        control={control}
        name="date"
        render={({
          field: { name, onBlur, onChange, ref, value },
          fieldState,
        }) => (
          <DateField
            isInvalid={fieldState.invalid}
            isRequired
            name={name}
            onBlur={onBlur}
            onChange={onChange}
            value={value}
          >
            <Label>Release date</Label>
            {/* React Hook Form focuses the element in its ref, so give it the control, not the field. */}
            <DateInput ref={ref} />
            <FieldError>{fieldState.error?.message}</FieldError>
          </DateField>
        )}
        rules={{ required: "Enter a release date" }}
      />
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}
