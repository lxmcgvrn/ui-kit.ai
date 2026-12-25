import {
  Label,
  Slider,
  SliderOutput,
  SliderTrack,
} from "@ui-kit.ai/components";

export default function SliderOrientation() {
  return (
    <Slider defaultValue={40} orientation="vertical">
      <Label>Volume</Label>
      <SliderTrack />
      <SliderOutput />
    </Slider>
  );
}
