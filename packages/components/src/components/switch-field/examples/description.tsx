import { Description, SwitchButton, SwitchField } from "@ui-kit.ai/components";

export default function SwitchFieldDescription() {
  return (
    <SwitchField defaultSelected>
      <SwitchButton>Automatic updates</SwitchButton>
      <Description>Installs each new version overnight</Description>
    </SwitchField>
  );
}
