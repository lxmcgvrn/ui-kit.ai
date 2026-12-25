# ColorArea

`ColorArea` lets a user drag a thumb across a square, to adjust two channels of a color at once.

-   [Source](https://github.com/lxmcgvrn/ui-kit.ai/blob/main/packages/components/src/components/color-area)
-   [React Aria](https://react-aria.adobe.com/ColorArea)

```tsx
import { ColorArea } from "@ui-kit.ai/components";

<ColorArea
  aria-label="Accent color"
  className="max-w-48"
  defaultValue="hsb(226, 72%, 87%)"
  xChannel="saturation"
  yChannel="brightness"
/>
```

## Examples

### Channels

```tsx
import { ColorArea } from "@ui-kit.ai/components";

<ColorArea
  aria-label="Accent color"
  className="max-w-48"
  defaultValue="#3E63DD"
  xChannel="red"
  yChannel="green"
/>
```

### Disabled

```tsx
import { ColorArea } from "@ui-kit.ai/components";

<ColorArea
  aria-label="Accent color"
  className="max-w-48"
  defaultValue="hsb(226, 72%, 87%)"
  isDisabled
  xChannel="saturation"
  yChannel="brightness"
/>
```

## Props

### ColorArea

Takes only these props, `data-*`, `dir`, `hidden`, `inert`, `lang`, `translate`, and pointer, touch, scroll and animation events. TypeScript rejects any other attribute of its element, such as `title`.

| Prop | Type | Description |
| --- | --- | --- |
| `aria-describedby` | `string` | Identifies the element (or elements) that describes the object. |
| `aria-details` | `string` | Identifies the element (or elements) that provide a detailed, extended description for the object. |
| `aria-label` | `string` | Defines a string value that labels the current element. |
| `aria-labelledby` | `string` | Identifies the element (or elements) that labels the current element. |
| `className` | `ClassNameOrFunction<ColorAreaRenderProps>` | The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element. A function may be provided to compute the class based on component state. |
| `colorSpace` | `ColorSpace` | The color space that the color area operates in. The `xChannel` and `yChannel` must be in this color space. If not provided, this defaults to the color space of the `color` or `defaultColor` value. |
| `defaultValue` | `string \| Color` | The default value (uncontrolled). |
| `form` | `string` | The `<form>` element to associate the ColorArea with. The value of this attribute must be the id of a `<form>` in the same document. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form). |
| `id` | `string` | The element's unique identifier. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id). |
| `isDisabled` | `boolean` | Whether the ColorArea is disabled. |
| `onChange` | `(value: Color) => void` | Handler that is called when the value changes, as the user drags. |
| `onChangeEnd` | `(value: Color) => void` | Handler that is called when the user stops dragging. |
| `ref` | `React.ForwardedRef<HTMLDivElement>` | A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node. |
| `render` | `DOMRenderFunction<"div", ColorAreaRenderProps>` | Overrides the default DOM element with a custom render function. This allows rendering existing components with built-in styles and behaviors such as router links, animation libraries, and pre-styled components. Requirements: - You must render the expected element type (e.g. if `<button>` is expected, you cannot render an `<a>`). - Only a single root DOM element can be rendered (no fragments). - You must pass through props and ref to the underlying DOM element, merging with your own prop as appropriate. |
| `slot` | `string \| null` | A slot name for the component. Slots allow the component to receive props from a parent component. An explicit `null` value indicates that the local props completely override all props received from a parent. |
| `style` | `StyleOrFunction<ColorAreaRenderProps>` | The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the element. A function may be provided to compute the style based on component state. |
| `value` | `string \| Color` | The current value (controlled). |
| `xChannel` | `ColorChannel` | Color channel for the horizontal axis. |
| `xName` | `string` | The name of the x channel input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname). |
| `yChannel` | `ColorChannel` | Color channel for the vertical axis. |
| `yName` | `string` | The name of the y channel input element, used when submitting an HTML form. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname). |
