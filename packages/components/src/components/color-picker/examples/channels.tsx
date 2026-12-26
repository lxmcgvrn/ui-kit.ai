import { ColorPicker, ColorSlider, Label } from "@ui-kit.ai/components";

export default function ColorPickerChannels() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4" data-example-layout>
      <ColorPicker defaultValue="hsl(226, 70%, 55%)">
        <ColorSlider channel="hue">
          <Label>Hue</Label>
        </ColorSlider>
        <ColorSlider channel="saturation">
          <Label>Saturation</Label>
        </ColorSlider>
        <ColorSlider channel="lightness">
          <Label>Lightness</Label>
        </ColorSlider>
      </ColorPicker>
    </div>
  );
}
