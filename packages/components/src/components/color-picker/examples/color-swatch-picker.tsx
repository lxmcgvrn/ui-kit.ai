import {
  ColorField,
  ColorPicker,
  ColorSwatchPicker,
  ColorSwatchPickerItem,
  Input,
  Label,
} from "@ui-kit.ai/components";

export default function ColorPickerColorSwatchPicker() {
  return (
    <div className="flex w-fit flex-col gap-4" data-example-layout>
      <ColorPicker defaultValue="#3E63DD">
        <ColorField>
          <Label>Accent color</Label>
          <Input />
        </ColorField>
        <ColorSwatchPicker aria-label="Suggestions">
          <ColorSwatchPickerItem color="#3E63DD" />
          <ColorSwatchPickerItem color="#E54666" />
          <ColorSwatchPickerItem color="#29A383" />
          <ColorSwatchPickerItem color="#FFC53D" />
          <ColorSwatchPickerItem color="#8E4EC6" />
        </ColorSwatchPicker>
      </ColorPicker>
    </div>
  );
}
