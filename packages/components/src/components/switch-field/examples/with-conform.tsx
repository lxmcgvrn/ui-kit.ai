"use client";

import { BaseControl, useControl, useForm } from "@conform-to/react/future";
import { coerceFormValue } from "@conform-to/valibot/future";
import {
  Button,
  FieldError,
  Form,
  SwitchButton,
  SwitchField,
} from "@ui-kit.ai/components";
import { useRef } from "react";
import * as v from "valibot";

// A switch that is off sends nothing, so count it as false.
const schema = coerceFormValue(
  v.object({
    automaticUpdates: v.pipe(
      v.optional(v.boolean(), false),
      v.value(true, "Your team requires automatic updates"),
    ),
  }),
);

export default function SwitchFieldWithConform({
  onSubmit,
}: {
  onSubmit?: (values: { automaticUpdates: boolean }) => void;
}) {
  const { fields, form } = useForm(schema, {
    onSubmit: (event, { value }) => {
      event.preventDefault();
      onSubmit?.(value);
    },
    shouldRevalidate: "onInput",
  });
  const control = useRef<HTMLInputElement>(null);
  const { blur, change, checked, register } = useControl({
    defaultChecked: false,
    onFocus: () => control.current?.focus(),
  });

  return (
    <Form {...form.props} className="w-full max-w-sm" validationBehavior="aria">
      {/* React Aria sets this value without an input event, so Conform reads a named base control in its place. */}
      <BaseControl
        defaultChecked={false}
        name={fields.automaticUpdates.name}
        ref={register}
        type="checkbox"
      />
      <SwitchField
        inputRef={control}
        isInvalid={!fields.automaticUpdates.valid}
        isRequired
        isSelected={checked ?? false}
        onBlur={blur}
        onChange={change}
      >
        <SwitchButton>Automatic updates</SwitchButton>
        <FieldError>{fields.automaticUpdates.errors}</FieldError>
      </SwitchField>
      <Button type="submit" variant="primary">
        Save
      </Button>
    </Form>
  );
}
