# ColorSlider

`ColorSlider` lets a user drag a thumb to adjust one channel of a color, such as its hue or alpha.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/color-slider)
-   [React Aria](https://react-aria.adobe.com/ColorSlider)

```tsx
import { ColorSlider } from "@ui-kit.ai/components";

<ColorSlider channel="alpha" defaultValue="#5B5BD6" />
```

## Examples

### Disabled

```tsx
import { ColorSlider } from "@ui-kit.ai/components";

<ColorSlider channel="alpha" defaultValue="#5B5BD6" isDisabled />
```

### HSLA

```tsx
import { ColorSlider } from "@ui-kit.ai/components";

<div className="flex w-full flex-col gap-4">
  <ColorSlider channel="hue" defaultValue="hsl(240, 60%, 60%)" />
  <ColorSlider channel="saturation" defaultValue="hsl(240, 60%, 60%)" />
  <ColorSlider channel="lightness" defaultValue="hsl(240, 60%, 60%)" />
  <ColorSlider channel="alpha" defaultValue="hsl(240, 60%, 60%)" />
</div>
```

### RGBA

```tsx
import { ColorSlider } from "@ui-kit.ai/components";

<div className="flex w-full flex-col gap-4">
  <ColorSlider channel="red" defaultValue="#5B5BD6" />
  <ColorSlider channel="green" defaultValue="#5B5BD6" />
  <ColorSlider channel="blue" defaultValue="#5B5BD6" />
  <ColorSlider channel="alpha" defaultValue="#5B5BD6" />
</div>
```

## Props

`channel`

```ts
ColorChannel
```

Required

The color channel that the slider manipulates.

`aria-describedby`

```ts
string
```

Identifies the element (or elements) that describes the object.

`aria-details`

```ts
string
```

Identifies the element (or elements) that provide a detailed, extended description for the object.

`aria-label`

```ts
string
```

Defines a string value that labels the current element.

`aria-labelledby`

```ts
string
```

Identifies the element (or elements) that labels the current element.

`children`

```ts
| React.ReactNode
| ((
    values: ColorSliderRenderProps & {
      defaultChildren: React.ReactNode
    },
  ) => React.ReactNode)
```

The children of the component. A function may be provided to alter the children based on component state.

`className`

```ts
| string
| ((
    values: ColorSliderRenderProps & {
      defaultClassName: string | undefined
    },
  ) => string)
```

The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state.

`colorSpace`

```ts
ColorSpace
```

The color space that the slider operates in. The `channel` must be in this color space. If not provided, this defaults to the color space of the `color` or `defaultColor` value.

`defaultValue`

```ts
string | Color
```

The default value (uncontrolled).

`id`

```ts
string
```

The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).

`isDisabled`

```ts
boolean
```

Whether the whole Slider is disabled.

`name`

```ts
string
```

The name of the input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname).

`onChange`

```ts
(value: Color) => void
```

Handler that is called when the value changes, as the user drags.

`onChangeEnd`

```ts
(value: Color) => void
```

Handler that is called when the user stops dragging.

`orientation`

```ts
Orientation
```

Default: `"horizontal"`

The orientation of the Slider.

`slot`

```ts
string | null
```

A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent.

`style`

```ts
| React.CSSProperties
| ((
    values: ColorSliderRenderProps & {
      defaultStyle: React.CSSProperties
    },
  ) => React.CSSProperties | undefined)
```

The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state.

`value`

```ts
string | Color
```

The current value (controlled).
