import {
  ColorSwatchPicker,
  ColorSwatchPickerItem,
} from "@ui-kit.ai/components";

export default function ColorSwatchPickerLayoutStack() {
  return (
    <ColorSwatchPicker
      aria-label="Accent color"
      defaultValue="#3E63DD"
      layout="stack"
    >
      <ColorSwatchPickerItem color="#3E63DD" />
      <ColorSwatchPickerItem color="#E54666" />
      <ColorSwatchPickerItem color="#29A383" />
      <ColorSwatchPickerItem color="#FFC53D" />
      <ColorSwatchPickerItem color="#8E4EC6" />
    </ColorSwatchPicker>
  );
}
