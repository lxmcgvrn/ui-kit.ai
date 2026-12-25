import { IconBold, IconItalic, IconUnderline } from "@tabler/icons-react";
import { ToggleButton, ToggleButtonGroup } from "@ui-kit.ai/components";

export default function ToggleButtonGroupSelectionModeMultiple() {
  return (
    <ToggleButtonGroup
      aria-label="Text style"
      defaultSelectedKeys={["bold", "italic"]}
      selectionMode="multiple"
    >
      <ToggleButton aria-label="Bold" id="bold" isIcon>
        <IconBold aria-hidden />
      </ToggleButton>
      <ToggleButton aria-label="Italic" id="italic" isIcon>
        <IconItalic aria-hidden />
      </ToggleButton>
      <ToggleButton aria-label="Underline" id="underline" isIcon>
        <IconUnderline aria-hidden />
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
