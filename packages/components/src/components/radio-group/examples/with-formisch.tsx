"use client";

import { Field, handleSubmit, useForm } from "@formisch/react";
import {
  Button,
  FieldError,
  Form,
  Label,
  RadioButton,
  RadioField,
  RadioGroup,
} from "@ui-kit.ai/components";
import * as v from "valibot";

// Formisch starts a string field at '', which v.string() accepts, so check that it isn't empty.
const schema = v.object({
  release: v.pipe(v.string(), v.nonEmpty("Choose a release type")),
});

export default function RadioGroupWithFormisch({
  onSubmit,
}: {
  onSubmit?: (values: { release: string }) => void;
}) {
  const form = useForm({ schema });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit(form, (output) => onSubmit?.(output))}
      validationBehavior="aria"
    >
      <Field of={form} path={["release"]}>
        {(field) => (
          <RadioGroup
            isInvalid={field.errors !== null}
            isRequired
            name={field.props.name}
            onBlur={field.props.onBlur}
            onChange={field.onChange}
            onFocus={field.props.onFocus}
            // With "" as its value, no radio could be reached with Tab.
            value={field.input === "" ? null : field.input}
          >
            <Label>Release type</Label>
            {/* Formisch focuses the element in its ref, so give it the first radio, not the group. */}
            <RadioField inputRef={field.props.ref} value="patch">
              <RadioButton>Patch</RadioButton>
            </RadioField>
            <RadioField value="minor">
              <RadioButton>Minor</RadioButton>
            </RadioField>
            <RadioField value="major">
              <RadioButton>Major</RadioButton>
            </RadioField>
            <FieldError>{field.errors?.[0]}</FieldError>
          </RadioGroup>
        )}
      </Field>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}
