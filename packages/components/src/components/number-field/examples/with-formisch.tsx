"use client";

import { Field, handleSubmit, useForm } from "@formisch/react";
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
import * as v from "valibot";

const schema = v.object({
  copies: v.number("Enter how many copies"),
});

export default function NumberFieldWithFormisch({
  onSubmit,
}: {
  onSubmit?: (values: { copies: number }) => void;
}) {
  const form = useForm({ initialInput: { copies: Number.NaN }, schema });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit(form, (output) => onSubmit?.(output))}
      validationBehavior="aria"
    >
      <Field of={form} path={["copies"]}>
        {(field) => (
          <NumberField
            isInvalid={field.errors !== null}
            isRequired
            name={field.props.name}
            onBlur={field.props.onBlur}
            onChange={field.onChange}
            onFocus={field.props.onFocus}
            value={field.input}
          >
            <Label>Copies</Label>
            <FieldGroup>
              {/* Formisch focuses the element in its ref, so give it the control, not the field. */}
              <Input ref={field.props.ref} />
              <NumberFieldDecrementButton />
              <NumberFieldIncrementButton />
            </FieldGroup>
            <FieldError>{field.errors?.[0]}</FieldError>
          </NumberField>
        )}
      </Field>
      <Button type="submit" variant="primary">
        Print
      </Button>
    </Form>
  );
}
