import { Button, Tooltip, TooltipTrigger } from "@ui-kit.ai/components";

export default function TooltipDelay() {
  return (
    <TooltipTrigger delay={1000}>
      <Button variant="secondary">Preview</Button>
      <Tooltip>Opens in a new tab</Tooltip>
    </TooltipTrigger>
  );
}
