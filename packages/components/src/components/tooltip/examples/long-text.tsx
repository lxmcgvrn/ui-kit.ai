import { Button, Tooltip, TooltipTrigger } from "@ui-kit.ai/components";

export default function TooltipLongText() {
  return (
    <TooltipTrigger>
      <Button variant="secondary">Deprecate</Button>
      <Tooltip>
        Anyone who installs this version gets a warning, but it stays available
      </Tooltip>
    </TooltipTrigger>
  );
}
