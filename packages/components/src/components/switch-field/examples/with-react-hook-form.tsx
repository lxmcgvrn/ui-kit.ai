"use client";

import {
  Button,
  FieldError,
  Form,
  SwitchButton,
  SwitchField,
} from "@ui-kit.ai/components";
import { Controller, useForm } from "react-hook-form";

export default function SwitchFieldWithReactHookForm({
  onSubmit,
}: {
  onSubmit?: (values: { automaticUpdates: boolean }) => void;
}) {
  const { control, handleSubmit } = useForm({
    defaultValues: { automaticUpdates: false },
  });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit((values) => onSubmit?.(values))}
      validationBehavior="aria"
    >
      <Controller
        control={control}
        name="automaticUpdates"
        render={({
          field: { name, onBlur, onChange, ref, value },
          fieldState,
        }) => (
          <SwitchField
            inputRef={ref}
            isInvalid={fieldState.invalid}
            isRequired
            isSelected={value}
            name={name}
            onBlur={onBlur}
            onChange={onChange}
          >
            <SwitchButton>Automatic updates</SwitchButton>
            <FieldError>{fieldState.error?.message}</FieldError>
          </SwitchField>
        )}
        rules={{ required: "Your team requires automatic updates" }}
      />
      <Button type="submit" variant="primary">
        Save
      </Button>
    </Form>
  );
}
