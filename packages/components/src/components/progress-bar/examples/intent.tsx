import { Label, ProgressBar } from "@ui-kit.ai/components";

export default function ProgressBarIntent() {
  return (
    <ProgressBar
      className="max-w-sm"
      intent="error"
      value={40}
      valueLabel="Failed"
    >
      <Label>Installing packages</Label>
    </ProgressBar>
  );
}
