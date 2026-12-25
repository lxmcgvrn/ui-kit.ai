import { Label, Meter } from "@ui-kit.ai/components";

export default function MeterDefault() {
  return (
    <Meter className="max-w-sm" value={64}>
      <Label>Storage</Label>
    </Meter>
  );
}
