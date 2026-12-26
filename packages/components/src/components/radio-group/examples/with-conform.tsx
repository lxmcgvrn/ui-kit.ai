"use client";

import { BaseControl, useControl, useForm } from "@conform-to/react/future";
import { coerceFormValue } from "@conform-to/valibot/future";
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
import * as v from "valibot";

const schema = coerceFormValue(
  v.object({ release: v.string("Choose a release type") }),
);

export default function RadioGroupWithConform({
  onSubmit,
}: {
  onSubmit?: (values: { release: string }) => void;
}) {
  const { fields, form } = useForm(schema, {
    onSubmit: (event, { value }) => {
      event.preventDefault();
      onSubmit?.(value);
    },
    shouldRevalidate: "onInput",
  });
  const control = useRef<HTMLInputElement>(null);
  const { blur, change, register, value } = useControl({
    onFocus: () => control.current?.focus(),
  });

  return (
    <Form {...form.props} className="w-full max-w-sm" validationBehavior="aria">
      {/* React Aria sets this value without an input event, so Conform reads a named base control in its place. */}
      <BaseControl defaultValue="" name={fields.release.name} ref={register} />
      <RadioGroup
        isInvalid={!fields.release.valid}
        isRequired
        onBlur={blur}
        onChange={change}
        // With "" as its value, no radio could be reached with Tab.
        value={value === undefined || value === "" ? null : value}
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
        <FieldError>{fields.release.errors}</FieldError>
      </RadioGroup>
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}
