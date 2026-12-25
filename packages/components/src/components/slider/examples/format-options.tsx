import {
  Label,
  Slider,
  SliderOutput,
  SliderTrack,
} from "@ui-kit.ai/components";

export default function SliderFormatOptions() {
  return (
    <Slider
      className="max-w-sm"
      defaultValue={1.5}
      formatOptions={{ style: "unit", unit: "second" }}
      maxValue={3}
      step={0.5}
    >
      <Label>Delay</Label>
      <SliderOutput />
      <SliderTrack />
    </Slider>
  );
}
