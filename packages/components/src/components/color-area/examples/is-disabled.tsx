import { ColorArea } from "@ui-kit.ai/components";

export default function ColorAreaIsDisabled() {
  return (
    <div className="w-full max-w-48" data-example-layout>
      <ColorArea
        aria-label="Accent color"
        defaultValue="hsb(226, 72%, 87%)"
        isDisabled
        xChannel="saturation"
        yChannel="brightness"
      />
    </div>
  );
}
