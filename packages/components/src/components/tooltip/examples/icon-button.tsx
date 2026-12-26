import { IconLink } from "@tabler/icons-react";
import { Button, Tooltip, TooltipTrigger } from "@ui-kit.ai/components";

export default function TooltipIconButton() {
  return (
    <TooltipTrigger>
      <Button aria-label="Copy link" isIcon variant="secondary">
        <IconLink />
      </Button>
      <Tooltip>Copy link</Tooltip>
    </TooltipTrigger>
  );
}
