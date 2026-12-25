import {
  Label,
  RadioButton,
  RadioField,
  RadioGroup,
} from "@ui-kit.ai/components";

export default function RadioGroupIsDisabled() {
  return (
    <RadioGroup defaultValue="system" isDisabled>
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
    </RadioGroup>
  );
}
