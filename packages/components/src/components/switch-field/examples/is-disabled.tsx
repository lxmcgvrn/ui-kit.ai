import { SwitchButton, SwitchField } from "@ui-kit.ai/components";

export default function SwitchFieldIsDisabled() {
  return (
    <div className="flex flex-col gap-2" data-example-layout>
      <SwitchField defaultSelected isDisabled>
        <SwitchButton>Automatic updates</SwitchButton>
      </SwitchField>
      <SwitchField isDisabled>
        <SwitchButton>Early access</SwitchButton>
      </SwitchField>
    </div>
  );
}
