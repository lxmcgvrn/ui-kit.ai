import {
  Label,
  Slider,
  SliderOutput,
  SliderTrack,
} from "@ui-kit.ai/components";

export default function SliderIsDisabled() {
  return (
    <Slider className="max-w-sm" defaultValue={40} isDisabled>
      <Label>Volume</Label>
      <SliderOutput />
      <SliderTrack />
    </Slider>
  );
}
