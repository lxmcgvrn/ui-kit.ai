import { SwitchButton, SwitchField } from "@ui-kit.ai/components";

export default function SwitchFieldDefault() {
  return (
    <SwitchField defaultSelected>
      <SwitchButton>Automatic updates</SwitchButton>
    </SwitchField>
  );
}
