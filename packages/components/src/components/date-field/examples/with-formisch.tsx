"use client";

import type { Ref } from "react";

import { Field, handleSubmit, useForm } from "@formisch/react";
import { CalendarDate } from "@internationalized/date";
import {
  Button,
  DateField,
  DateInput,
  FieldError,
  Form,
  Label,
} from "@ui-kit.ai/components";
import * as v from "valibot";

const schema = v.object({
  date: v.instance(CalendarDate, "Enter a release date"),
});

export default function DateFieldWithFormisch({
  onSubmit,
}: {
  onSubmit?: (values: { date: CalendarDate }) => void;
}) {
  const form = useForm({ schema });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit(form, (output) => onSubmit?.(output))}
      validationBehavior="aria"
    >
      <Field of={form} path={["date"]}>
        {(field) => (
          <DateField
            isInvalid={field.errors !== null}
            isRequired
            name={field.props.name}
            onBlur={field.props.onBlur}
            onChange={(date) => field.onChange(date ?? undefined)}
            onFocus={field.props.onFocus}
            value={field.input ?? null}
          >
            <Label>Release date</Label>
            {/* Formisch focuses the element in its ref, so give it the control, not the field. */}
            {/* Its type expects a form control, but Formisch only focuses it, so `DateInput` works. */}
            <DateInput ref={field.props.ref as Ref<HTMLDivElement>} />
            <FieldError>{field.errors?.[0]}</FieldError>
          </DateField>
        )}
      </Field>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}
