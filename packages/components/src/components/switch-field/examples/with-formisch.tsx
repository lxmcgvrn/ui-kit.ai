"use client";

import { Field, handleSubmit, useForm } from "@formisch/react";
import {
  Button,
  FieldError,
  Form,
  SwitchButton,
  SwitchField,
} from "@ui-kit.ai/components";
import * as v from "valibot";

const schema = v.object({
  automaticUpdates: v.pipe(
    v.boolean(),
    v.value(true, "Your team requires automatic updates"),
  ),
});

export default function SwitchFieldWithFormisch({
  onSubmit,
}: {
  onSubmit?: (values: { automaticUpdates: boolean }) => void;
}) {
  const form = useForm({ initialInput: { automaticUpdates: false }, schema });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit(form, (output) => onSubmit?.(output))}
      validationBehavior="aria"
    >
      <Field of={form} path={["automaticUpdates"]}>
        {(field) => (
          <SwitchField
            inputRef={field.props.ref}
            isInvalid={field.errors !== null}
            isRequired
            isSelected={field.input}
            name={field.props.name}
            onBlur={field.props.onBlur}
            onChange={field.onChange}
            onFocus={field.props.onFocus}
          >
            <SwitchButton>Automatic updates</SwitchButton>
            <FieldError>{field.errors?.[0]}</FieldError>
          </SwitchField>
        )}
      </Field>
      <Button type="submit" variant="primary">
        Save
      </Button>
    </Form>
  );
}
