import {
  Label,
  Slider,
  SliderOutput,
  SliderThumb,
  SliderTrack,
} from "@ui-kit.ai/components";

export default function SliderRange() {
  return (
    <Slider className="max-w-sm" defaultValue={[20, 70]}>
      <Label>Battery</Label>
      <SliderOutput />
      <SliderTrack>
        <SliderThumb aria-label="From" index={0} />
        <SliderThumb aria-label="To" index={1} />
      </SliderTrack>
    </Slider>
  );
}
