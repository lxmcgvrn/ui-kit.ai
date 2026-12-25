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

<ColorSlider channel="hue" defaultValue="hsl(240, 60%, 60%)" />
<ColorSlider channel="saturation" defaultValue="hsl(240, 60%, 60%)" />
<ColorSlider channel="lightness" defaultValue="hsl(240, 60%, 60%)" />
<ColorSlider channel="alpha" defaultValue="hsl(240, 60%, 60%)" />
```

### RGBA

```tsx
import { ColorSlider } from "@ui-kit.ai/components";

<ColorSlider channel="red" defaultValue="#5B5BD6" />
<ColorSlider channel="green" defaultValue="#5B5BD6" />
<ColorSlider channel="blue" defaultValue="#5B5BD6" />
<ColorSlider channel="alpha" defaultValue="#5B5BD6" />
```

## Props

### ColorSlider

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `channel` (required) | `ColorChannel` | The color channel that the slider manipulates. |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `children` | `ChildrenOrFunction<ColorSliderRenderProps>` | The children of the component. A function may be provided to alter the children based on component state. |
| `className` | `ClassNameOrFunction<ColorSliderRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `colorSpace` | `ColorSpace` | The color space that the slider operates in. The `channel` must be in this color space. If not provided, this defaults to the color space of the `color` or `defaultColor` value. |
| `defaultValue` | `string \| Color` | The default value (uncontrolled). |
| `form` | `string` | The `<form>` element to associate the input with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form). |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDisabled` | `boolean` | Whether the whole Slider is disabled. |
| `name` | `string` | The name of the input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname). |
| `onChange` | `(value: Color) => void` | Handler that is called when the value changes, as the user drags. |
| `onChangeEnd` | `(value: Color) => void` | Handler that is called when the user stops dragging. |
| `orientation` | `Orientation` | The orientation of the Slider. Default: `"horizontal"` |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", ColorSliderRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<ColorSliderRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `value` | `string \| Color` | The current value (controlled). |
