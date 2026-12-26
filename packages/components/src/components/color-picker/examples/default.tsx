import {
  Button,
  ColorArea,
  ColorField,
  ColorPicker,
  ColorSlider,
  ColorSwatch,
  DialogTrigger,
  Input,
  Label,
  Popover,
  PopoverDialog,
} from "@ui-kit.ai/components";

export default function ColorPickerDefault() {
  return (
    <ColorPicker defaultValue="hsb(226, 72%, 87%)">
      <DialogTrigger>
        <Button variant="secondary">
          <ColorSwatch className="size-4" />
          Accent color
        </Button>
        <Popover>
          <PopoverDialog className="flex w-64 flex-col gap-4">
            <ColorArea
              colorSpace="hsb"
              xChannel="saturation"
              yChannel="brightness"
            />
            <ColorSlider channel="hue" colorSpace="hsb" />
            <ColorField>
              <Label>Hex</Label>
              <Input />
            </ColorField>
          </PopoverDialog>
        </Popover>
      </DialogTrigger>
    </ColorPicker>
  );
}
