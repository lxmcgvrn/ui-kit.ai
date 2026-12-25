import { Label, Meter } from "@ui-kit.ai/components";

export default function MeterValueLabel() {
  return (
    <Meter
      className="max-w-sm"
      maxValue={10}
      value={6.4}
      valueLabel="6.4 of 10 GB"
    >
      <Label>Storage</Label>
    </Meter>
  );
}
