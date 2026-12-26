import { ColorWheel } from "@ui-kit.ai/components";

export default function ColorWheelRadius() {
  return (
    <ColorWheel
      aria-label="Accent color"
      defaultValue="hsl(226, 70%, 55%)"
      innerRadius={40}
      outerRadius={64}
    />
  );
}
