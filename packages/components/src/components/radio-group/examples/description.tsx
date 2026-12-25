import {
  Description,
  Label,
  RadioButton,
  RadioField,
  RadioGroup,
} from "@ui-kit.ai/components";

export default function RadioGroupDescription() {
  return (
    <RadioGroup defaultValue="system">
      <Label>Theme</Label>
      <RadioField value="system">
        <RadioButton>System</RadioButton>
        <Description>Follows your computer</Description>
      </RadioField>
      <RadioField value="light">
        <RadioButton>Light</RadioButton>
        <Description>Dark text on white</Description>
      </RadioField>
      <RadioField value="dark">
        <RadioButton>Dark</RadioButton>
        <Description>Light text on black</Description>
      </RadioField>
    </RadioGroup>
  );
}
