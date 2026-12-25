import { IconPin } from "@tabler/icons-react";
import { ToggleButton } from "@ui-kit.ai/components";

export default function ToggleButtonVariantTertiary() {
  return (
    <ToggleButton defaultSelected variant="tertiary">
      <IconPin aria-hidden />
      Pin
    </ToggleButton>
  );
}
