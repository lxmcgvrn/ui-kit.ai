import { Label, ProgressBar } from "@ui-kit.ai/components";

export default function ProgressBarDefault() {
  return (
    <ProgressBar className="max-w-sm" value={40}>
      <Label>Installing packages</Label>
    </ProgressBar>
  );
}
