import {
  IconAlignCenter,
  IconAlignLeft,
  IconAlignRight,
} from "@tabler/icons-react";
import { ToggleButton, ToggleButtonGroup } from "@ui-kit.ai/components";

export default function ToggleButtonGroupOrientationVertical() {
  return (
    <ToggleButtonGroup
      aria-label="Alignment"
      defaultSelectedKeys={["left"]}
      orientation="vertical"
    >
      <ToggleButton aria-label="Left" id="left" isIcon>
        <IconAlignLeft aria-hidden />
      </ToggleButton>
      <ToggleButton aria-label="Center" id="center" isIcon>
        <IconAlignCenter aria-hidden />
      </ToggleButton>
      <ToggleButton aria-label="Right" id="right" isIcon>
        <IconAlignRight aria-hidden />
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
