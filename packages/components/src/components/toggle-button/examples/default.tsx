import { IconPin } from "@tabler/icons-react";
import { ToggleButton } from "@ui-kit.ai/components";

export default function ToggleButtonDefault() {
  return (
    <ToggleButton defaultSelected>
      <IconPin aria-hidden />
      Pin
    </ToggleButton>
  );
}
