import { Description, SwitchButton, SwitchField } from "@ui-kit.ai/components";

export default function SwitchFieldOnTheRight() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4" data-example-layout>
      <SwitchField defaultSelected>
        <SwitchButton className="flex-row-reverse justify-between">
          Automatic updates
        </SwitchButton>
        <Description className="ms-0">
          Installs each new version overnight
        </Description>
      </SwitchField>
      <SwitchField>
        <SwitchButton className="flex-row-reverse justify-between">
          Early access
        </SwitchButton>
        <Description className="ms-0">
          Shows new features before their release
        </Description>
      </SwitchField>
    </div>
  );
}
