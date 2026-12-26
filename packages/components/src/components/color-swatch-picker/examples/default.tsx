import {
  ColorSwatchPicker,
  ColorSwatchPickerItem,
} from "@ui-kit.ai/components";

export default function ColorSwatchPickerDefault() {
  return (
    <ColorSwatchPicker aria-label="Accent color" defaultValue="#3E63DD">
      <ColorSwatchPickerItem color="#3E63DD" />
      <ColorSwatchPickerItem color="#E54666" />
      <ColorSwatchPickerItem color="#29A383" />
      <ColorSwatchPickerItem color="#FFC53D" />
      <ColorSwatchPickerItem color="#8E4EC6" />
    </ColorSwatchPicker>
  );
}
