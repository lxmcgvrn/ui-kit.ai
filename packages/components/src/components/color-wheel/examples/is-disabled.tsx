import { ColorWheel } from "@ui-kit.ai/components";

export default function ColorWheelIsDisabled() {
  return (
    <ColorWheel
      aria-label="Accent color"
      defaultValue="hsl(226, 70%, 55%)"
      isDisabled
    />
  );
}
