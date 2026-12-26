"use client";

import {
  Button,
  FieldError,
  Form,
  Label,
  RadioButton,
  RadioField,
  RadioGroup,
} from "@ui-kit.ai/components";
import { Controller, useForm } from "react-hook-form";

export default function RadioGroupWithReactHookForm({
  onSubmit,
}: {
  onSubmit?: (values: { release: null | string }) => void;
}) {
  const { control, handleSubmit } = useForm({
    defaultValues: { release: null as null | string },
  });

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={handleSubmit((values) => onSubmit?.(values))}
      validationBehavior="aria"
    >
      <Controller
        control={control}
        name="release"
        render={({
          field: { name, onBlur, onChange, ref, value },
          fieldState,
        }) => (
          <RadioGroup
            isInvalid={fieldState.invalid}
            isRequired
            name={name}
            onBlur={onBlur}
            onChange={onChange}
            value={value}
          >
            <Label>Release type</Label>
            {/* React Hook Form focuses the element in its ref, so give it the first radio, not the group. */}
            <RadioField inputRef={ref} value="patch">
              <RadioButton>Patch</RadioButton>
            </RadioField>
            <RadioField value="minor">
              <RadioButton>Minor</RadioButton>
            </RadioField>
            <RadioField value="major">
              <RadioButton>Major</RadioButton>
            </RadioField>
            <FieldError>{fieldState.error?.message}</FieldError>
          </RadioGroup>
        )}
        rules={{ required: "Choose a release type" }}
      />
      <Button type="submit" variant="primary">
        Publish
      </Button>
    </Form>
  );
}
