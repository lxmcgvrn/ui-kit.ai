import { ProgressCircle } from "@ui-kit.ai/components";

export default function ProgressBarCircle() {
  return (
    <div className="flex gap-4" data-example-layout>
      <ProgressCircle aria-label="Installing packages" value={40} />
      <ProgressCircle aria-label="Installing packages" isIndeterminate />
    </div>
  );
}
