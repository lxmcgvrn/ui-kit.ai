import { IconColorPicker } from "@tabler/icons-react";
import {
  ColorField,
  ColorPicker,
  ColorSlider,
  ColorSwatch,
  DialogTrigger,
  FieldButton,
  FieldGroup,
  Input,
  Label,
  Popover,
  PopoverDialog,
} from "@ui-kit.ai/components";

export default function ColorFieldThemePicker() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <ColorPicker defaultValue="#5000ff">
        <ColorField>
          <Label>Accent color</Label>
          <FieldGroup>
            <Input icon={<ColorSwatch className="size-5" />} />
            <DialogTrigger>
              <FieldButton aria-label="Pick a color">
                <IconColorPicker />
              </FieldButton>
              <Popover>
                <PopoverDialog className="flex min-w-64 flex-col gap-4">
                  <ColorSlider channel="hue" colorSpace="hsl">
                    <Label>Hue</Label>
                  </ColorSlider>
                  <ColorSlider channel="saturation" colorSpace="hsl">
                    <Label>Saturation</Label>
                  </ColorSlider>
                  <ColorSlider channel="lightness" colorSpace="hsl">
                    <Label>Lightness</Label>
                  </ColorSlider>
                </PopoverDialog>
              </Popover>
            </DialogTrigger>
          </FieldGroup>
        </ColorField>
      </ColorPicker>
    </div>
  );
}
