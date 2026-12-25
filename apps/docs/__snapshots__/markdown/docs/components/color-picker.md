# ColorPicker

`ColorPicker` shares a color between the color components inside it, which all show and edit it.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/color-picker)
-   [React Aria](https://react-aria.adobe.com/ColorPicker)

```tsx
import { Button, ColorArea, ColorField, ColorPicker, ColorSlider, ColorSwatch, DialogTrigger, Input, Label, Popover, PopoverDialog } from "@ui-kit.ai/components";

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
```

## Examples

### Channels

```tsx
import { ColorPicker, ColorSlider, Label } from "@ui-kit.ai/components";

<ColorPicker defaultValue="hsl(226, 70%, 55%)">
  <ColorSlider channel="hue">
    <Label>Hue</Label>
  </ColorSlider>
  <ColorSlider channel="saturation">
    <Label>Saturation</Label>
  </ColorSlider>
  <ColorSlider channel="lightness">
    <Label>Lightness</Label>
  </ColorSlider>
</ColorPicker>
```

### Suggested colors

```tsx
import { ColorField, ColorPicker, ColorSwatchPicker, ColorSwatchPickerItem, Input, Label } from "@ui-kit.ai/components";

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
```

## Props

### ColorPicker

| Prop | Type | Description |
| --- | --- | --- |
| `children` (required) | `ChildrenOrFunction<ColorPickerRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `defaultValue` | `string \| Color` | The default value (uncontrolled). |
| `onChange` | `(value: Color) => void` | Handler that is called when the value changes. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `value` | `string \| Color` | The current value (controlled). |
