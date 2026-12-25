import { IconPin } from "@tabler/icons-react";
import { ToggleButton } from "@ui-kit.ai/components";

export default function ToggleButtonIsIcon() {
  return (
    <ToggleButton aria-label="Pin" defaultSelected isIcon>
      <IconPin aria-hidden />
    </ToggleButton>
  );
}
