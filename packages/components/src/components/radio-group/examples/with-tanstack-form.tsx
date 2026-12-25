"use client";

import { revalidateLogic, useForm } from "@tanstack/react-form";
import {
  Button,
  FieldError,
  Form,
  Label,
  RadioButton,
  RadioField,
  RadioGroup,
} from "@ui-kit.ai/components";
import { useRef } from "react";

export default function RadioGroupWithTanStackForm({
  onSubmit,
}: {
  onSubmit?: (values: { release: null | string }) => void;
}) {
  const control = useRef<HTMLInputElement>(null);
  const form = useForm({
    defaultValues: { release: null as null | string },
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
        name="release"
        validators={{
          onDynamic: ({ value }) =>
            value !== null ? undefined : "Choose a release type",
        }}
      >
        {(field) => (
          <RadioGroup
            isInvalid={!field.state.meta.isValid}
            isRequired
            name={field.name}
            onBlur={field.handleBlur}
            onChange={field.handleChange}
            value={field.state.value}
          >
            <Label>Release type</Label>
            <RadioField inputRef={control} value="patch">
              <RadioButton>Patch</RadioButton>
            </RadioField>
            <RadioField value="minor">
              <RadioButton>Minor</RadioButton>
            </RadioField>
            <RadioField value="major">
              <RadioButton>Major</RadioButton>
            </RadioField>
            <FieldError>{field.state.meta.errors[0]}</FieldError>
          </RadioGroup>
        )}
      </form.Field>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}
