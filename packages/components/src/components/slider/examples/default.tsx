import {
  Label,
  Slider,
  SliderOutput,
  SliderTrack,
} from "@ui-kit.ai/components";

export default function SliderDefault() {
  return (
    <Slider className="max-w-sm" defaultValue={40}>
      <Label>Volume</Label>
      <SliderOutput />
      <SliderTrack />
    </Slider>
  );
}
