import { Label, ProgressBar } from "@ui-kit.ai/components";

export default function ProgressBarIsIndeterminate() {
  return (
    <ProgressBar className="max-w-sm" isIndeterminate>
      <Label>Installing packages</Label>
    </ProgressBar>
  );
}
