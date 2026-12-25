import {
  IconArrowBackUp,
  IconArrowForwardUp,
  IconBold,
  IconItalic,
  IconUnderline,
} from "@tabler/icons-react";
import {
  Button,
  Separator,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
} from "@ui-kit.ai/components";

export default function ToolbarOrientationVertical() {
  return (
    <Toolbar aria-label="Formatting" orientation="vertical">
      <ToggleButtonGroup
        aria-label="Text style"
        defaultSelectedKeys={["bold"]}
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
      <Separator />
      <Button aria-label="Undo" isIcon variant="tertiary">
        <IconArrowBackUp aria-hidden />
      </Button>
      <Button aria-label="Redo" isIcon variant="tertiary">
        <IconArrowForwardUp aria-hidden />
      </Button>
    </Toolbar>
  );
}
