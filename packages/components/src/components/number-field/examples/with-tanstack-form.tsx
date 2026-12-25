"use client";

import { revalidateLogic, useForm } from "@tanstack/react-form";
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

export default function NumberFieldWithTanStackForm({
  onSubmit,
}: {
  onSubmit?: (values: { copies: number }) => void;
}) {
  const control = useRef<HTMLInputElement>(null);
  const form = useForm({
    defaultValues: { copies: Number.NaN },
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
        name="copies"
        validators={{
          onDynamic: ({ value }) =>
            Number.isNaN(value) ? "Enter how many copies" : undefined,
        }}
      >
        {(field) => (
          <NumberField
            isInvalid={!field.state.meta.isValid}
            isRequired
            name={field.name}
            onBlur={field.handleBlur}
            onChange={field.handleChange}
            value={field.state.value}
          >
            <Label>Copies</Label>
            <FieldGroup>
              <Input ref={control} />
              <NumberFieldDecrementButton />
              <NumberFieldIncrementButton />
            </FieldGroup>
            <FieldError>{field.state.meta.errors[0]}</FieldError>
          </NumberField>
        )}
      </form.Field>
      <Button type="submit" variant="primary">
        Print
      </Button>
    </Form>
  );
}
