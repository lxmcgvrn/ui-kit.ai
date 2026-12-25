"use client";

import type { CalendarDate } from "@internationalized/date";

import { revalidateLogic, useForm } from "@tanstack/react-form";
import {
  Button,
  Calendar,
  DateInput,
  DatePicker,
  DatePickerButton,
  FieldError,
  FieldGroup,
  Form,
  Label,
  Popover,
  PopoverDialog,
} from "@ui-kit.ai/components";
import { useRef } from "react";

export default function DatePickerWithTanStackForm({
  onSubmit,
}: {
  onSubmit?: (values: { date: CalendarDate | null }) => void;
}) {
  const control = useRef<HTMLDivElement>(null);
  const form = useForm({
    defaultValues: { date: null as CalendarDate | null },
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
        name="date"
        validators={{
          onDynamic: ({ value }) =>
            value !== null ? undefined : "Enter a release date",
        }}
      >
        {(field) => (
          <DatePicker
            isInvalid={!field.state.meta.isValid}
            isRequired
            name={field.name}
            onBlur={field.handleBlur}
            onChange={field.handleChange}
            value={field.state.value}
          >
            <Label>Release date</Label>
            <FieldGroup>
              <DateInput ref={control} />
              <DatePickerButton />
            </FieldGroup>
            <FieldError>{field.state.meta.errors[0]}</FieldError>
            <Popover>
              <PopoverDialog className="p-2">
                <Calendar />
              </PopoverDialog>
            </Popover>
          </DatePicker>
        )}
      </form.Field>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}
