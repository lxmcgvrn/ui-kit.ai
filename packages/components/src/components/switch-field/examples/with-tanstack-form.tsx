"use client";

import { revalidateLogic, useForm } from "@tanstack/react-form";
import {
  Button,
  FieldError,
  Form,
  SwitchButton,
  SwitchField,
} from "@ui-kit.ai/components";
import { useRef } from "react";

export default function SwitchFieldWithTanStackForm({
  onSubmit,
}: {
  onSubmit?: (values: { automaticUpdates: boolean }) => void;
}) {
  const control = useRef<HTMLInputElement>(null);
  const form = useForm({
    defaultValues: { automaticUpdates: false },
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
        name="automaticUpdates"
        validators={{
          onDynamic: ({ value }) =>
            value ? undefined : "Your team requires automatic updates",
        }}
      >
        {(field) => (
          <SwitchField
            inputRef={control}
            isInvalid={!field.state.meta.isValid}
            isRequired
            isSelected={field.state.value}
            name={field.name}
            onBlur={field.handleBlur}
            onChange={field.handleChange}
          >
            <SwitchButton>Automatic updates</SwitchButton>
            <FieldError>{field.state.meta.errors[0]}</FieldError>
          </SwitchField>
        )}
      </form.Field>
      <Button type="submit" variant="primary">
        Save
      </Button>
    </Form>
  );
}
