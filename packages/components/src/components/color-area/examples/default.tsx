import { ColorArea } from "@ui-kit.ai/components";

export default function ColorAreaDefault() {
  return (
    <div className="w-full max-w-48" data-example-layout>
      <ColorArea
        aria-label="Accent color"
        defaultValue="hsb(226, 72%, 87%)"
        xChannel="saturation"
        yChannel="brightness"
      />
    </div>
  );
}
