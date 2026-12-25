import { ColorArea } from "@ui-kit.ai/components";

export default function ColorAreaDefault() {
  return (
    <ColorArea
      aria-label="Accent color"
      className="max-w-48"
      defaultValue="hsb(226, 72%, 87%)"
      xChannel="saturation"
      yChannel="brightness"
    />
  );
}
