import { Button, Tooltip, TooltipTrigger } from "@ui-kit.ai/components";

export default function TooltipWithDescription() {
  return (
    <TooltipTrigger>
      <Button variant="secondary">1.4.0</Button>
      <Tooltip>
        <div>
          <p>Latest version</p>
          <p className="text-lo-contrast">Published 2 days ago</p>
        </div>
      </Tooltip>
    </TooltipTrigger>
  );
}
