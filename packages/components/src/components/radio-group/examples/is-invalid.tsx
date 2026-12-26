import {
  FieldError,
  Label,
  RadioButton,
  RadioField,
  RadioGroup,
} from "@ui-kit.ai/components";

export default function RadioGroupIsInvalid() {
  return (
    <RadioGroup isInvalid>
      <Label>Theme</Label>
      <RadioField value="system">
        <RadioButton>System</RadioButton>
      </RadioField>
      <RadioField value="light">
        <RadioButton>Light</RadioButton>
      </RadioField>
      <RadioField value="dark">
        <RadioButton>Dark</RadioButton>
      </RadioField>
      <FieldError>Choose a theme</FieldError>
    </RadioGroup>
  );
}
