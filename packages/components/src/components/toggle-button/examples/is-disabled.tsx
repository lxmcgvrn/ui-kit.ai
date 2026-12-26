import { ToggleButton } from "@ui-kit.ai/components";

export default function ToggleButtonIsDisabled() {
  return (
    <div className="flex gap-3" data-example-layout>
      <ToggleButton defaultSelected isDisabled>
        Pin
      </ToggleButton>
      <ToggleButton isDisabled>Mute</ToggleButton>
    </div>
  );
}
