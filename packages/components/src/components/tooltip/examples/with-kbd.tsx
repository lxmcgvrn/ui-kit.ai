import { Button, Kbd, Tooltip, TooltipTrigger } from "@ui-kit.ai/components";

export default function TooltipWithKbd() {
  return (
    <TooltipTrigger>
      <Button variant="secondary">Search</Button>
      <Tooltip>
        Search the docs
        <Kbd>⌘K</Kbd>
      </Tooltip>
    </TooltipTrigger>
  );
}
