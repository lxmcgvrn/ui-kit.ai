import { Label, Meter } from "@ui-kit.ai/components";

export default function MeterIntent() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4" data-example-layout>
      <Meter intent="success" value={24}>
        <Label>Documents</Label>
      </Meter>
      <Meter intent="warning" value={82}>
        <Label>Pictures</Label>
      </Meter>
      <Meter intent="error" value={97}>
        <Label>Videos</Label>
      </Meter>
    </div>
  );
}
