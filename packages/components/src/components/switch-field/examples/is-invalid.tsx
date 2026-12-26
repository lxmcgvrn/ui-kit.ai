import { FieldError, SwitchButton, SwitchField } from "@ui-kit.ai/components";

export default function SwitchFieldIsInvalid() {
  return (
    <SwitchField isInvalid>
      <SwitchButton>Automatic updates</SwitchButton>
      <FieldError>Your team requires automatic updates</FieldError>
    </SwitchField>
  );
}
