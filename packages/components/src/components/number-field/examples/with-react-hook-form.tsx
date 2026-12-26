"use client";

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
import { Controller, useForm } from "react-hook-form";

export default function NumberFieldWithReactHookForm({
  onSubmit,
}: {
  onSubmit?: (values: { copies: number }) => void;
}) {
  const { control, handleSubmit } = useForm({
    defaultValues: { copies: Number.NaN },
  });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit((values) => onSubmit?.(values))}
      validationBehavior="aria"
    >
      <Controller
        control={control}
        name="copies"
        render={({
          field: { name, onBlur, onChange, ref, value },
          fieldState,
        }) => (
          <NumberField
            isInvalid={fieldState.invalid}
            isRequired
            name={name}
            onBlur={onBlur}
            onChange={onChange}
            value={value}
          >
            <Label>Copies</Label>
            <FieldGroup>
              {/* React Hook Form focuses the element in its ref, so give it the control, not the field. */}
              <Input ref={ref} />
              <NumberFieldDecrementButton />
              <NumberFieldIncrementButton />
            </FieldGroup>
            <FieldError>{fieldState.error?.message}</FieldError>
          </NumberField>
        )}
        rules={{
          validate: (value) => !Number.isNaN(value) || "Enter how many copies",
        }}
      />
      <Button type="submit" variant="primary">
        Print
      </Button>
    </Form>
  );
}
